const { execSync } = require('child_process');

let commitHash = 'desconhecido';

try {
  commitHash = execSync('git rev-parse --short HEAD').toString().trim();
} catch (e) {
  console.warn('Não foi possível obter o commit hash:', e.message);
}

module.exports = {
  expo: {
    name: "HelpLink",
    slug: "helplink",
    scheme: "helplink",
    version: "1.0.0",

    orientation: "portrait",
    userInterfaceStyle: "automatic",

    icon: "./assets/icon.png",
    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },

    android: {
      package: "com.helplink.app",
      versionCode: 1,
      adaptiveIcon: {
        foregroundImage: "./assets/icon.png",
        backgroundColor: "#ffffff"
      },
      googleServicesFile: "./google-services.json"     // 🔥 NECESSÁRIO PARA FIREBASE
    },

    ios: {
      bundleIdentifier: "com.helplink.app",
      supportsTablet: true
    },

    web: {
      favicon: "./assets/icon.png"
    },

    plugins: [
      "expo-router",

      // 🔥 OBRIGATÓRIO PARA QUE O google-services.json FUNCIONE NO EAS
      [
        "expo-build-properties",
        {
          android: {
            googleServicesFile: "./google-services.json"
          }
        }
      ]
    ],

    extra: {
      commitHash,
      eas: {
        projectId: "35593bbc-079f-43ff-8f11-a91483c70cbf"   // 👈 ADICIONADO AQUI
      }
    },

    experiments: {
      typedRoutes: true
    }
  }
};
