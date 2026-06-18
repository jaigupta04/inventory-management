export const validateRequest = (schema) => (req, _res, next) => {
  const validatedResult = schema.parse({
    body: req.body,
    params: req.params,
    query: req.query,
  });

  if (validatedResult.body) {
    req.body = validatedResult.body;
  }

  if (validatedResult.params) {
    req.params = validatedResult.params;
  }

  req.validatedQuery = validatedResult.query || req.query;

  next();
};
