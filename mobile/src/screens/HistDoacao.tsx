import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getDoacoes } from '@/api/doacao';
import { Doacao } from '@/models/doacao';
import { useSession } from '@/services/SessionProvider';
import { styles } from '@/styles/screens/HistDoacao';

export default function HistDoacao() {
  const { user, isAuthenticated } = useSession() as any;

  const [doacoes, setDoacoes] = useState<Doacao[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDoacoes = useCallback(async () => {
    if (!isAuthenticated) {
      setDoacoes([]);
      setError(null);
      setLoading(false);
      return;
    }

    try {
      setError(null);
      const data = await getDoacoes();

      const filtradas = user?.idUsuario
        ? data.filter((d: Doacao) => d.usuarioId === user.idUsuario)
        : data;

      setDoacoes(filtradas);
    } catch (err: any) {
      let msg =
        err?.response?.data?.mensagem ||
        err?.response?.data?.erro ||
        err?.message ||
        'Erro ao carregar histórico.';

      setError(msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isAuthenticated, user?.idUsuario]);

  useEffect(() => {
    loadDoacoes();
  }, [loadDoacoes]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadDoacoes();
  };

  const formatarData = (data?: string | null) => {
    if (!data) return '-';
    try {
      const date = new Date(data);
      return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return data;
    }
  };

  const getStatusStyle = (status?: string) => {
    const base = status?.toUpperCase() || 'ABERTA';

    if (base === 'CONCLUIDA') {
      return {
        container: styles.statusAprovado,
        text: styles.statusTextAprovado,
      };
    }
    if (base === 'CANCELADA') {
      return {
        container: styles.statusCancelado,
        text: styles.statusTextCancelado,
      };
    }
    return {
      container: styles.statusPendente,
      text: styles.statusTextPendente,
    };
  };

  const getStatusLabel = (status?: string) => {
    const base = status?.toUpperCase() || 'ABERTA';
    if (base === 'CONCLUIDA') return 'Concluída';
    if (base === 'CANCELADA') return 'Cancelada';
    return 'Aberta';
  };

  const renderDoacaoItem = ({ item }: { item: Doacao }) => {
    const statusStyle = getStatusStyle(item.status);

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>
              {item.instituicaoNome || 'Instituição não informada'}
            </Text>

            <Text style={styles.cardDate}>
              Solicitada em: {formatarData(item.dtSolicitacao)}
            </Text>

            {item.dtConfirmacao && (
              <Text style={styles.cardDate}>
                Confirmada em: {formatarData(item.dtConfirmacao)}
              </Text>
            )}
          </View>
        </View>

        <View style={[styles.cardStatus, statusStyle.container]}>
          <Text style={[styles.statusText, statusStyle.text]}>
            {getStatusLabel(item.status)}
          </Text>
        </View>

        {/* 🔥 Removido completamente itens */}
        {/* Exibe somente a descrição enviada pelo backend */}
        {item.itemDescricao ? (
          <View style={styles.cardInfo}>
            <Ionicons name="information-circle-outline" size={16} color="#6B7280" />
            <Text style={styles.cardInfoText}>{item.itemDescricao}</Text>
          </View>
        ) : null}

        <View style={styles.cardInfo}>
          <Ionicons name="person-outline" size={16} color="#6B7280" />
          <Text style={styles.cardInfoText}>
            Doado por: {item.usuarioNome || 'Usuário não informado'}
          </Text>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#22C55E" />
          <Text style={styles.loadingText}>Carregando doações...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color="#EF4444" />
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={loadDoacoes}>
            <Text style={styles.retryButtonText}>Tentar Novamente</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (doacoes.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-outline" size={64} color="#6B7280" />
          <Text style={styles.emptyText}>Nenhuma doação encontrada</Text>
          <Text style={[styles.emptyText, { marginTop: 8, fontSize: 14 }]}>
            Suas doações aparecerão aqui
          </Text>

          <TouchableOpacity
            style={[styles.retryButton, { marginTop: 16 }]}
            onPress={handleRefresh}
          >
            <Text style={styles.retryButtonText}>Recarregar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 8,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: '600',
            color: '#111827',
          }}
        >
          Histórico de Doações
        </Text>

        <TouchableOpacity
          onPress={handleRefresh}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 999,
            borderWidth: 1,
            borderColor: '#22C55E',
          }}
        >
          <Ionicons name="refresh" size={18} color="#22C55E" />
          <Text
            style={{
              marginLeft: 6,
              color: '#22C55E',
              fontWeight: '500',
            }}
          >
            Recarregar
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={doacoes}
        renderItem={renderDoacaoItem}
        keyExtractor={(item: Doacao) => item.idDoacao.toString()}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#22C55E']}
            tintColor="#22C55E"
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
