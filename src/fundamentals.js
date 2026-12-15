import catalog from './topics.json' with { type: 'json' }
export const toolSources = {
  mstest:
    'using Microsoft.VisualStudio.TestTools.UnitTesting;\n\nnamespace Arithmetic.Tests;\n\n[TestClass]\npublic class CalculatorTests\n{\n    [TestInitialize] public void Setup() { }\n    [TestCleanup] public void Cleanup() { }\n\n    [TestMethod]\n    public void AddsTwoNumbers() => Assert.AreEqual(30, Calculator.Add(10, 20));\n\n    [TestMethod]\n    [DataRow(1, 2, 3)]\n    [DataRow(-3, 2, -1)]\n    public void AddsRows(int a, int b, int expected) => Assert.AreEqual(expected, Calculator.Add(a, b));\n}\n\ninternal static class Calculator { public static int Add(int a, int b) => a + b; }',
  xunit:
    'using Xunit;\n\nnamespace Arithmetic.Tests;\n\npublic class CalculatorTests : IDisposable\n{\n    public CalculatorTests() { /* Per-case setup */ }\n    public void Dispose() { /* Per-case cleanup */ }\n\n    [Fact]\n    public void AddsTwoNumbers() => Assert.Equal(30, Calculator.Add(10, 20));\n\n    [Theory]\n    [InlineData(1, 2, 3)]\n    [InlineData(-3, 2, -1)]\n    public void AddsRows(int a, int b, int expected) => Assert.Equal(expected, Calculator.Add(a, b));\n}\n\ninternal static class Calculator { public static int Add(int a, int b) => a + b; }',
}
export const sections = [
  'Getting started',
  'Types and data',
  'Members and state',
  'Parameters and construction',
  'Object-oriented design',
  'Debugging and quality',
]
export const teachingTopics = catalog
export const topics = catalog.filter((t) => t.id !== 'bank-accounts')
export const bank = catalog.at(-1)
export function quizFor(topic) {
  const { mistake } = topic
  const quiz = mistake
    ? {
        prompt: 'What happens when you run the intentional failure example?',
        correct: mistake.diagnostic ?? mistake.runtimeError,
        alternatives: [
          'Runs without an error',
          'Missing entry point (CS5001)',
          'Missing semicolon (CS1002)',
        ],
        reason: mistake.reason,
      }
    : topic.quiz
  const options = [...quiz.alternatives]
  options.splice(teachingTopics.indexOf(topic) % 4, 0, quiz.correct)
  return { prompt: quiz.prompt, correct: quiz.correct, options, reason: quiz.reason }
}
