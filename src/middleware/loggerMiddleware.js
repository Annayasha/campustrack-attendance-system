const loggerMiddleware = (store) => (next) => (action) => {
  console.group(`Redux Action: ${action.type}`);

  console.log("Previous State:", store.getState());

  const result = next(action);

  console.log("Action:", action);
  console.log("Next State:", store.getState());

  console.groupEnd();

  return result;
};

export default loggerMiddleware;