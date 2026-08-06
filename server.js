import Fastify from 'fastify'

const fastify = Fastify({logger: true})

const start = async() => {
    try{
        await fastify.listen({port: 3000})
        console.log('Servidor está rodando')
    }
    catch(err){
        fastify.log.error(err)
        process.exit(1)
    }
}

start()

function materiasLiberadas(aprovadas, todasMaterias){
    return todasMaterias.filter(materia =>
        !aprovadas.includes(materia.id) && //para não liberar matérias já feitas
        materia.prerequisitos.every(preReq => aprovadas.include(preReq)) //verifica pre requisitos
    )
}

fastify.post('/liberadas', {
    schema:{
        body:{
            type: 'object',
            required: ['aprovadas'],
            properties: {
                aprovadas:{
                    type: 'array',
                    items: {type: 'string'}
                }
            }
        }
    }, async (request, reply) => {
        try{
            const {aprovadas} = request.body

            //apenas caso o front end envie IDs inválidos
            const idsValidos = materias.map(m => m.id)
            const invalidas = aprovadas.filter(id => !idsValidos.include(id))
            if(invalidas.length > 0) {
                return reply.code(400).send({erro: 'IDs Inválidos'})
            }

            const resultado = materiasLiberadas(aprovadas, materias)
            return reply.send(resultado)
        
        }catch(err) {
            fastify.log.error(err)
            return.reply.status(500).send({erro: Erro Interno})
        }
    }
})

fastify.get('/materias', async (request, reply) =>{
    try{
        return reply.send(materias)
    }catch(err){
        fastify.log.error(err)
        return reply.status(500).send({erro: 'Erro interno'})
    }
})

