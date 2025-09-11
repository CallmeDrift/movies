import ServerFactory from './api/infrastructure/adapter/api/factory/ServerFactory'
import AuthRouterFactory from './auth/infrastructure/adapter/api/factory/AuthRouterFactory'
import InventoryRouterFactory from './inventory/infrastructure/adapter/api/factory/InventoryRouterFactory'
import MovieRouterFactory from './movie/infrastructure/adapter/api/factory/MovieRouterFactory'

const movieRouter = MovieRouterFactory.create()
const AuthRouter = AuthRouterFactory.create()
const InventoryRouter = InventoryRouterFactory.create()

const server = ServerFactory.create([movieRouter, AuthRouter, InventoryRouter])

server.start()
