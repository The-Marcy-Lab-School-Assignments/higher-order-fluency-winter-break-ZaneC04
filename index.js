// Test data
const animals = ['cheetah', 'dog', 'cat', 'dodobird', 'bear', 'dolphin'];
const numbers = [22, 15, 1114, 416, 37, 4];
const alumni = [
  { name: 'Ana', job: 'UBS', language: 'JavaScript', age: 24 },
  { name: 'Stephanie', job: 'JPMorgan', language: 'JavaScript', age: 25 },
  { name: 'Devonte', job: 'SqaureSpace', language: 'JavaScript', age: 27 },
  { name: 'Cielo', job: 'NYT', language: 'JavaScript', age: 25 },
  { name: 'Randy', job: 'Palo Alto', language: 'JavaScript', age: 23 },
  { name: 'Azim', job: ' UBS', language: 'JavaScript', age: 25 },
  { name: 'Melissa', job: 'NYT', language: 'JavaScript', age: 27 },
];

// Questions 1-7 (using animals array)
const pluralize = (arr) => {
  return arr.map(word => word + "s")
}

const uppercase = (arr) => {
  return arr.map(word => word[0].toUpperCase() + word.slice(1))
}

const longWords = (arr) => {
  return arr.filter(word => word.length > 3)
}

const oddLength = (arr) => {
  return arr.filter(word => word.length % 2 > 0)
}

const longToShort = (arr) => {
  return arr.toSorted((a, b) => b.length - a.length)
}

const noVowel = (arr) => {
  return arr.map(word => word.replace(/[aeiou]/gi, 'x'))
}

const allFour = (arr) => {
  return arr.every(animal => animal.length === 4)
}

// Questions 8-9 (using numbers array)
const sum = (arr) => {
  return arr.reduce((acc, val) => acc + val, 0)
}

const evenNumbers = (arr) => {
  return arr.filter(num => num % 2 === 0)
}
// Questions 10-15 (using alumni array)
const oddJob = (arr) => {
  return arr.filter(alum => alum.job.length % 2 > 0)
}

const updateLanguage = (arr) => {
  return alumni.map(alum => {
    if (alum.language === "JavaScript") {
      return { ...alum, language: 'ES6' }
    }
    return alum
  })
}

const orderedAlumni = (arr) => {
  return arr.sort((a, b) => b.age - a.age)
}

const averageAge = (arr) => {
  ages = arr.reduce((acc, alum) => acc + alum.age, 0)
  return Math.round(ages / arr.length)
}

const ninetiesBabies = (arr) => {
  return arr.filter(alum => alum.age > 25)
}

const allUseJavaScript = (arr) => {
  return arr.every(alum => alum.language === "JavaScript")
}


// Export functions for testing
module.exports = {
  pluralize,
  uppercase,
  longWords,
  oddLength,
  longToShort,
  noVowel,
  allFour,
  sum,
  evenNumbers,
  oddJob,
  updateLanguage,
  orderedAlumni,
  averageAge,
  ninetiesBabies,
  allUseJavaScript,
};
