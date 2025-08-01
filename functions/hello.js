// functions/hello.js
exports.handler = async (event, context) => {
  return {
    statusCode: 200,
    body: "¡Hola desde la función de prueba! ¡Funciona!",
  };
};
