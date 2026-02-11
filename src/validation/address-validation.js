import Joi from "joi";

const createAddressesValidation = Joi.object({
  street: Joi.string().max(100).optional(),
  city: Joi.string().max(100).optional(),
  province: Joi.string().max(100).optional(),
  country: Joi.string().min(1).max(100).required(),
  postal_code: Joi.string().max(10).optional(),
});

const getAddressesValidation = Joi.number().integer().positive().required();

const updateAddressesValidation = Joi.object({
  id: Joi.number().min(1).positive().required(),
  street: Joi.string().max(100).optional(),
  city: Joi.string().max(100).optional(),
  province: Joi.string().max(100).optional(),
  country: Joi.string().min(1).max(100).required(),
  postal_code: Joi.string().max(10).optional(),
});
export {
  createAddressesValidation,
  getAddressesValidation,
  updateAddressesValidation,
};
