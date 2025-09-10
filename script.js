function diffArray(arr1,arr2) {
  const differentElements = [...arr1.filter((str) => arr2.indexOf(str) === -1), ...arr2.filter((str) => arr1.indexOf(str) === -1)];
  console.log(differentElements);
  return differentElements;
}

diffArray(["diamond","stick","apple"],["stick","emerald","bread"]);
diffArray(["car","bus"],["car","bus"]);
diffArray(["court","library","house","school"],["court","library"]);
