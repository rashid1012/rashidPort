import React from "react";
import Layout from "../common/Layout";
import { useForm } from "react-hook-form";
import { apiUrl } from "../common/Config";
import toast from "react-hot-toast";

const Contact = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
    setError,
    reset,
  } = useForm();

  const onSubmit = (data) => {
    fetch(`${apiUrl}/contact`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status === 200) {
          toast.success(result.message);
          reset();
        } else {
          const errors = result.errors;
          Object.keys(errors).forEach((field) => {
            setError(field, { message: errors[field][0] });
          });
        }
      });
  };

  return (
    <Layout>
      <div className="container py-5 mt-5">
        <div className="d-flex align-items-center justify-content-center">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-100"
            style={{ maxWidth: "750px" }}
          >
            <div className="card border-0 shadow rounded-4">
              <div className="card-body p-4">
                <h4 className="text-center fw-semibold mb-4 border-bottom pb-2">
                  Contact Us
                </h4>

                <div className="row g-3">
                  {/* Left Section - Name & Email */}
                  <div className="col-md-6">
                    {/* Name */}
                    <div className="mb-3">
                      <label className="form-label fw-semibold small mb-1">
                        Name
                      </label>
                      <input
                        {...register("name", {
                          required: "The name field is required.",
                        })}
                        type="text"
                        className={`form-control ${
                          errors.name && "is-invalid"
                        }`}
                        placeholder="Enter your name"
                      />
                      {errors.name && (
                        <p className="invalid-feedback small mb-0">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                      <label className="form-label fw-semibold small mb-1">
                        Email
                      </label>
                      <input
                        {...register("email", {
                          required: "The email field is required.",
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address",
                          },
                        })}
                        type="text"
                        className={`form-control ${
                          errors.email && "is-invalid"
                        }`}
                        placeholder="Enter your email"
                      />
                      {errors.email && (
                        <p className="invalid-feedback small mb-0">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right Section - Message */}
                  <div className="col-md-6">
                    <div className="mb-3 h-100 d-flex flex-column">
                      <label className="form-label fw-semibold small mb-1">
                        Message
                      </label>
                      <textarea
                        {...register("message", {
                          required: "The message field is required.",
                        })}
                        rows="5"
                        className={`form-control flex-grow-1 ${
                          errors.message && "is-invalid"
                        }`}
                        placeholder="Write your message..."
                      ></textarea>
                      {errors.message && (
                        <p className="invalid-feedback small mb-0">
                          {errors.message.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="mt-3">
                  <button className="btn btn-primary w-100 rounded-3 py-2 fw-semibold">
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
