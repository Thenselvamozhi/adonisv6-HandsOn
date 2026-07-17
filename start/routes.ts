/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'

const AuthController = () => import('#controllers/auth_controller')
const DepartmentsController = () => import('#controllers/departments_controller')
const DoctorsController = () => import('#controllers/doctors_controller')

router.post('/login', [AuthController, 'login'])

router
  .group(() => {
    router.get('/me', [AuthController, 'me'])
    router.resource('departments', DepartmentsController)
    router.resource('doctors', DoctorsController)
  })
  .use(middleware.jwtAuth())