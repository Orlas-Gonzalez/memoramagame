pipeline {
  agent any

  environment {
    NODE_VERSION = '22'
    APP_NAME = 'orlando-gonzalez-dev'
    DEPLOY_PATH = '/var/www/orlando-gonzalez-dev'
    BASE_PATH = '/gjzc/'
    DEPLOY_HOST = 'YOUR_VPS_IP'
    DEPLOY_USER = 'root'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install dependencies') {
      steps {
        sh 'corepack enable'
        sh 'corepack prepare pnpm@10.26.2 --activate'
        sh 'pnpm install --frozen-lockfile'
      }
    }

    stage('Build app') {
      steps {
        sh 'VITE_BASE_PATH=/gjzc/ pnpm run build'
      }
    }

    stage('Deploy to VPS') {
      steps {
        sshagent(['vps-ssh-key']) {
          sh '''
            ssh -o StrictHostKeyChecking=no ${DEPLOY_USER}@${DEPLOY_HOST} "mkdir -p ${DEPLOY_PATH}/gjzc"
            scp -r dist/* ${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH}/gjzc/
            ssh -o StrictHostKeyChecking=no ${DEPLOY_USER}@${DEPLOY_HOST} "chown -R www-data:www-data ${DEPLOY_PATH} && nginx -t && systemctl reload nginx"
          '''
        }
      }
    }
  }

  post {
    success {
      echo 'Deploy completado correctamente.'
    }
    failure {
      echo 'El deploy falló. Revisa Jenkins logs.'
    }
  }
}
