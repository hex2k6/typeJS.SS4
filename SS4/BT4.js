function handleUnionType(input) {
    if (typeof input === 'string') {
        console.log("".concat(input.length, " k\u00FD t\u1EF1"));
    }
    else if (typeof input === 'number') {
        if (input % 2 === 0) {
            console.log("".concat(input, " l\u00E0 s\u1ED1 ch\u1EB5n"));
        }
        else {
            console.log("".concat(input, " l\u00E0 s\u1ED1 l\u1EBB"));
        }
    }
    else {
        console.log('kiểu dữ liệu không hợp lệ');
    }
}
;
