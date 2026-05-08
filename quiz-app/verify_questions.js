import { questionsData } from './src/data/questions.js';

// Test data from the source files
const testCases = [
  {
    unit: 'unit1',
    questionIndex: 0,
    expectedQuestion: 'Which among the following is not a form of diversity in India?',
    expectedCorrectOptionPrefix: 'A)', // Should be "None of the these"
    expectedCorrectText: 'None of the these'
  },
  {
    unit: 'unit1',
    questionIndex: 1,
    expectedQuestion: 'Marriage of high caste man with a low caste woman is called',
    expectedCorrectOptionPrefix: 'A)', // Should be "Hypogamy"
    expectedCorrectText: 'Hypogamy'
  },
  {
    unit: 'unit1',
    questionIndex: 10,
    expectedQuestion: 'Animal husbandry refers',
    expectedCorrectOptionPrefix: 'A)', // Should be "to livestock raising and selective breeding"
    expectedCorrectText: 'to livestock raising and selective breeding'
  }
];

console.log('🔍 VERIFICATION TEST - Checking Question Parsing Accuracy\n');
console.log('='.repeat(80));

let passCount = 0;
let failCount = 0;

testCases.forEach((test, idx) => {
  console.log(`\nTest ${idx + 1}: Unit ${test.unit}, Question ${test.questionIndex}`);
  console.log('-'.repeat(80));
  
  const unit = questionsData[test.unit];
  
  if (!unit) {
    console.log('❌ FAIL: Unit not found');
    failCount++;
    return;
  }
  
  if (test.questionIndex >= unit.length) {
    console.log(`❌ FAIL: Question index out of range (only ${unit.length} questions)`);
    failCount++;
    return;
  }
  
  const question = unit[test.questionIndex];
  
  console.log(`Question: "${question.question.substring(0, 60)}..."`);
  console.log(`Expected: "${test.expectedCorrectText}"`);
  console.log(`Got: "${question.correctAnswer}"`);
  
  // Check if correct answer contains the expected text
  if (question.correctAnswer.includes(test.expectedCorrectText)) {
    console.log('✅ PASS: Correct answer matches!');
    passCount++;
  } else {
    console.log('❌ FAIL: Correct answer does NOT match!');
    failCount++;
  }
  
  // Show all options for context
  console.log('\nAll options:');
  question.options.forEach((opt, i) => {
    const marker = opt === question.correctAnswer ? ' ← CORRECT' : '';
    console.log(`  ${i+1}. ${opt}${marker}`);
  });
});

console.log('\n' + '='.repeat(80));
console.log(`\n📊 RESULTS: ${passCount} passed, ${failCount} failed\n`);

// Count total questions per unit
console.log('📋 Question Count Summary:');
console.log(`  Unit 1 (MSE-I): ${questionsData.unit1.length} questions`);
console.log(`  Unit 2 (MSE-II): ${questionsData.unit2.length} questions`);
console.log(`  Unit 3 (Unit-III): ${questionsData.unit3.length} questions`);
console.log(`  TOTAL: ${questionsData.unit1.length + questionsData.unit2.length + questionsData.unit3.length} questions`);
