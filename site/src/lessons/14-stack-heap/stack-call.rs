// @expect ok
fn main() {
    let x = 5;
    let y = add_one(x);
    println!("{y}");
}

fn add_one(n: i32) -> i32 {
    let result = n + 1;
    result
}
