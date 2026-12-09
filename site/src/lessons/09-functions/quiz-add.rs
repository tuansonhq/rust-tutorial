// @expect ok
fn add(a: i32, b: i32) -> i32 {
    a + b
}

fn main() {
    let total = {
        let base = add(2, 3);
        base * 2
    };
    println!("{total}");
}
