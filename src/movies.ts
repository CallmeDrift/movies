import ServerFactory from './api/infrastructure/adapter/api/factory/ServerFactory'
import AuthRouterFactory from './auth/infrastructure/adapter/api/factory/AuthRouterFactory'
import MovieRouterFactory from './movie/infrastructure/adapter/api/factory/MovieRouterFactory'

const movieRouter = MovieRouterFactory.create()
const AuthRouter = AuthRouterFactory.create()

const server = ServerFactory.create([movieRouter, AuthRouter])

server.start()
