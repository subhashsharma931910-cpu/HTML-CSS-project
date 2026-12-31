import {formateCurrency} from "../scripts/utils/money.js";


console.log('test suite: formateCurrency');

console.log('convert cents into doller');

if(formateCurrency(2095) === "20.95"){
  console.log('passed');
} else {
  console.log('failed');
}


console.log('works with 0');

if(formateCurrency(0) === '0.00'){
  console.log('passed');
} else {
  console.log('failed');
}

console.log('round up to nearest cent');

if(formateCurrency(2000.5)=== '20.01'){
  console.log('passed');
} else{
  console.log('failed');
}