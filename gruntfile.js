const uglify = require("grunt-contrib-uglify");

module.exports = function(grunt){
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),
        less: {
            //ambiente de desenvolvimento
            development: {
                files: {
                    'dev/styles/main.css': 'src/styles/main.less'
                }
            },
            //ambiente de produção
            production: {
                options: {
                    compress: true,
                },
                files: {
                    'dist/styles/main.min.css': 'src/styles/main.less'
                }
            }
        },
        uglify: {
            target: {
                files: {
                    'dist/scripts/main.min.js': 'src/scripts/main.js'
                }
            }
        }
    })

    grunt.loadNpmTasks('grunt-contrib-less');//less
    grunt.loadNpmTasks('grunt-contrib-uglify');//comprimir o javascript

    grunt.registerTask('default', ['less:development']);
    grunt.registerTask('build', ['less:production', 'uglify']);
}
