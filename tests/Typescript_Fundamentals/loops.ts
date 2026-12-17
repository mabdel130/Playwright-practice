const testBrowsers = ["chrome", "Mozilla", "Safari"];


for (let index = 0; index < testBrowsers.length; index++) {
  //console.log(index, testBrowsers[index]);
}
// FOR oF 
for (const x of testBrowsers) {
  console.log(`Run smoke test in ${x+1}`);
}

let environments = ["Testing","production","Staging"];

for (let Environment of environments) {
  console.log(`Element: ${Environment}`);
}
