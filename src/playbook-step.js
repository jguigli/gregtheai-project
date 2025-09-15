
// sleep between 1 and 3 sec
const sleep = () => new Promise(res => setTimeout(res, 1000 + Math.random() * 2000))
const fail = () => Math.random() < 0.1

export async function transform(config, deps) { ///////////////////
  await sleep()
  if (fail())
    throw new Error("Transform failed")
  return { transformed: true, input: deps ? deps : config}
}

export async function llm(config) {
  await sleep()
  if (fail())
    throw new Error("LLLm failed")

  return { text: "mocked llm output", prompt: config.prompt }
}