pipeline {

    agent any

    stages {

        stage('Checkout') {
            steps {
                git branch: 'master',
                    url: 'https://github.com/SivaSurya-28/docker_task.git'
            }
		}

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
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
                    docker stop docker-task_con || true
                    docker rm docker-task_con || true
                    docker run -d --name docker-task_con -p 8081:80 docker-task
                '''
            }
        }
    }
}
