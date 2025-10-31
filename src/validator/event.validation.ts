import Joi, { required } from 'joi'

export const  createEventValidator=(data:any)=>{
    const event = Joi.object({
      name: Joi.string().required(),
      total_row: Joi.number().min(1).required(),
      total_column: Joi.number().min(1).required(),
    });
    return event.validate(data, { abortEarly: false });
}

export const updateEventValidator = (data:any) => {
  const event = Joi.object({
    name: Joi.string().optional(),
    total_row: Joi.number().min(1).optional(),
    total_column: Joi.number().min(1).optional(),
  });
  return event.validate(data,{abortEarly:false});
};