const Joi = require("joi");

const listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().required().min(0),
    image: Joi.object({
      url: Joi.string().uri().allow("", null),   // ✅ nested object
      filename: Joi.string().allow("", null)     // optional field
    })
  }).required()
});

const reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().min(1).max(5).required(),
    comment: Joi.string().required(),
  }).required(),
});

module.exports = { listingSchema, reviewSchema };   // ✅ dono export karo




// const Joi = require("joi");
// const review = require("./models/review");

// module.exports.listingSchema = Joi.object({
//     listing: Joi.object({
//         title: Joi.string().required(),
//         description: Joi.string().required(),
//         location: Joi.string().required(),
//         country: Joi.string().required(),
//         price: Joi.number().required().min(0),
//         image: Joi.string().allow("", null),
//     }).required()
// });


// const reviewSchema = Joi.object({
//   review: Joi.object({
//     rating: Joi.number().min(1).max(5).required(),
//     comment: Joi.string().required(),
//   }).required(),
// });

// module.exports = {reviewSchema };