pipeline {

    agent any

    stages {

        stage('Checkout') {
            steps {
                git branch: 'master',
                    url: 'https://github.com/SivaSurya-28/docker_task.git'
            }
        }
stage('Install Node.js and npm') {
    steps {
        sh '''
            sudo apt update
            sudo apt install -y nodejs npm
        '''
    }
}

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Validate') {
            steps {
                sh 'npm run validate'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }
	stage('Archive Artifacts') {
    steps {
        archiveArtifacts artifacts: 'dist/**', fingerprint: true
    }
}

        stage('Deploy') {
            steps {
                sh 'docker build -t docker-task .'
                sh '''
                    docker stop docker-task || true
                    docker rm docker-task || true
                    docker run -d --name docker-task_con -p 8081:80 docker-task
                '''
            }
        }
    }
}
