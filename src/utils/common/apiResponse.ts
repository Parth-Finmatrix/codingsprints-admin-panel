// // lib/apiResponse.ts
// export const successResponse = (
//   data: any,
//   message = "Success",
//   status = 200,
// ) => {
//   return Response.json(
//     {
//       success: true,
//       message,
//       data,
//     },
//     { status },
//   );
// };

// export const errorResponse = (
//   message = "Something went wrong",
//   status = 500,
//   errors?: any,
// ) => {
//   return Response.json(
//     {
//       success: false,
//       message,
//       errors,
//     },
//     { status },
//   );

//   // throw new Error(message, errors);
// };

export const successResponse = (
  data: any,
  message = "Success",
  status = 200,
) => {
  return Response.json(
    {
      success: true,
      message,
      data,
    },
    { status },
  );
};

export const errorResponse = (
  message = "Something went wrong",
  status = 500,
  code?: string,
  errors?: any,
) => {
  return Response.json(
    {
      success: false,
      code,
      message,
      errors,
    },
    { status },
  );
};
