function processInput(input: string | number | boolean): void {
  if (typeof input === 'string') {
    if (/^\d+$/.test(input)) {
      // Chuoi chi chua so
      let num = Number(input);
      console.log(num * num);
    } else {
      // Dem ky tu chu cai
      let letters = input.match(/[a-zA-Z]/g);
      let count = letters ? letters.length : 0;
      console.log(`${count} ky tu chu cai`);
    }
  } else if (typeof input === 'number') {
    //@ts-ignore
    if (input < 2 || !Number.isInteger(input)) {
      console.log("Khong phai so nguyen to");
      return;
    }

    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(input); i++) {
      if (input % i === 0) {
        isPrime = false;
        break;
      }
    }

    console.log(isPrime ? "La so nguyen to" : "Khong phai so nguyen to");
  } else if (typeof input === 'boolean') {
    console.log(input ? "Gia tri la true - tien hanh xu ly" : "Gia tri la false - dung xu ly");
  }
}

processInput("123");    
processInput(7);          
processInput(9);          
processInput(true);      
processInput(false);     