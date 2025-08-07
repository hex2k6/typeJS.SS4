//@ts-ignore
function handleUnionType (input: string | number): void {
    if (typeof input === 'string') {
        console.log(`${input.length} ký tự`);
    } else if (typeof input === 'number') {
        if (input % 2 === 0) {
            console.log(`${input} là số chẵn`);
        } else {
            console.log(`${input} là số lẻ`);
        }
    } else {
        console.log('kiểu dữ liệu không hợp lệ');
    }
};
    