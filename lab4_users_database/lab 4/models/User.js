const mongoose = require("mongoose");

// Regex validators
const CITY_REGEX = /^[A-Za-z ]+$/;                       // alphabets + spaces only
const ZIP_REGEX = /^\d{5}-\d{4}$/;                       // 12345-1234
const PHONE_REGEX = /^\d-\d{3}-\d{3}-\d{4}$/;            // 1-123-123-1234
const URL_REGEX = /^https?:\/\/.+/i;                     // http or https

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "username is required"],
      minlength: [4, "username must be at least 4 characters"],
      maxlength: [100, "username must be at most 100 characters"],
      trim: true
    },

    email: {
      type: String,
      required: [true, "email is required"],
      unique: true, // creates a unique index (still handle duplicate key errors)
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "email must be a valid email address"]
    },

    city: {
      type: String,
      required: [true, "city is required"],
      trim: true,
      validate: {
        validator: (v) => CITY_REGEX.test(v),
        message: "city must contain only alphabets and spaces"
      }
    },

    website: {
      type: String,
      required: [true, "website is required"],
      trim: true,
      validate: {
        validator: (v) => URL_REGEX.test(v),
        message: "website must be a valid URL starting with http or https"
      }
    },

    zipcode: {
      type: String,
      required: [true, "zipcode is required"],
      validate: {
        validator: (v) => ZIP_REGEX.test(v),
        message: "zipcode must match format 12345-1234"
      }
    },

    phone: {
      type: String,
      required: [true, "phone is required"],
      validate: {
        validator: (v) => PHONE_REGEX.test(v),
        message: "phone must match format 1-123-123-1234"
      }
    }
  },
  { timestamps: true }
);

// Helps enforce unique email in Atlas (ensure index exists)
userSchema.index({ email: 1 }, { unique: true });

module.exports = mongoose.model("User", userSchema);
