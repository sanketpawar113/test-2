import sum from "./sum";

test("checking sum fuction test-1",()=>{
    let a = 10;
    let b = 10;
    let output = 20;
    expect(sum(a,b)).toBe(output);
});

test("checking sum fuction test-2",()=>{
    expect(sum(10,20)).toBe(30);
});