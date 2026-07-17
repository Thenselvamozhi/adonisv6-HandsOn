import type { HttpContext } from '@adonisjs/core/http'

import Doctor from "#models/doctor";
import { createDoctorValidator } from '#validators/doctor';
import { updateDoctorValidator } from '#validators/update_doctor';


export default class DoctorsController {
    public async index(){
        try{
            return await Doctor
                .query().preload('department').orderBy('id', 'asc')
        }catch(error){
            throw error
        }
    }
    public async show({params}: HttpContext){
        try{
            const doctor = await Doctor.findOrFail(params.id)
            await doctor.load('department')
            return doctor
        }catch(error){
            throw(error)
        }
    }
    public async store({request, response}: HttpContext){
        try{
            const data = await request.validateUsing(createDoctorValidator)
            const doctor = await Doctor.create(data)
            return response.created(doctor)
        }catch(error){
            throw(error)
        }
    }
    public async update({request, response, params}: HttpContext){
        try{
            const doctor = await Doctor.findOrFail(params.id)
            const data = await request.validateUsing(updateDoctorValidator, {meta: {doctorId: params.id}})
            doctor.merge(data)
            await doctor.save()
            return response.ok(doctor)
        }catch(error){
            throw(error)
        }
    }
    public async destroy({params, response}:HttpContext){
        try{
            const doctor = await Doctor.findOrFail(params.id)
            await doctor.delete()
            return response.ok({message: 'Doctor deleted successfully'})
        }catch(error){
            throw(error)
        }
    }
}