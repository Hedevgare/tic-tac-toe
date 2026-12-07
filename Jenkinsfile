pipeline {
    agent any
    
    environment {
        REMOTE_USER = credentials('VPS-Username')
        REMOTE_HOST = credentials('VPS-IP')
        REMOTE_PATH = "/var/www/html/playground/tic-tac-toe"
        SSH_CRED_ID = "VPS-Key"
        KNOWN_HOSTS = credentials('VPS-Known-Hosts')
    }
    
    stages {        
        stage("Install Dependencies") {
            steps {
                sh """
                npm install
                """
            }
        }
        
        stage("Build") {
            steps {
                sh """
                npm run build
                """
            }
        }
        
        stage("Deploy") {
            steps {
                withCredentials([sshUserPrivateKey(credentialsId: env.SSH_CRED_ID, keyFileVariable: 'SSH_KEY')]) {
                    sh '''
                    scp -i "$SSH_KEY" -o UserKnownHostsFile="$KNOWN_HOSTS" -o StrictHostKeyChecking=yes -r build/* "$REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH"
                    '''
                }
            }
        }
        
        stage("Set Permissions") {
            steps {
                withCredentials([sshUserPrivateKey(credentialsId: env.SSH_CRED_ID, keyFileVariable: 'SSH_KEY')]) {
                    sh '''
                    ssh -i "$SSH_KEY" -o UserKnownHostsFile="$KNOWN_HOSTS" -o StrictHostKeyChecking=yes "$REMOTE_USER@$REMOTE_HOST" "sudo chmod -R 644 $REMOTE_PATH/static && sudo chmod -R +X $REMOTE_PATH/static"
                    '''
                }
            }
        }
    }
}