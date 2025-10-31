import Joi from 'joi'

export const createBookingValidation=(data:any)=>{
 const booking=Joi.object({
    event_id:Joi.string().required(),
    full_name:Joi.string().required(),
    count_mesto:Joi.string().required()
 })
 return booking.validate(data,{abortEarly:false})
}

export const updateBookingValidation = (data: any) => {
  const booking = Joi.object({
    event_id: Joi.string().optional(),
    full_name: Joi.string().optional(),
    count_mesto: Joi.string().optional(),
  });
  return booking.validate(data, { abortEarly: false });
};