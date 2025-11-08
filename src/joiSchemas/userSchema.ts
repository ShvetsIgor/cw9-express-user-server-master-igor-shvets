import Joi from 'joi'

export const userSchema = Joi.object({

    id: Joi.number().min(1).max(1000).required(),
    userName: Joi.string().max(30).required()

})

export const postSchema = Joi.object({
    id: Joi.number().min(1).max(9999).required(),
    userId: Joi.number().min(1).max(1000).required(),
    title: Joi.string().min(1).max(300).required(),
    text: Joi.string().max(9999).required()
})

