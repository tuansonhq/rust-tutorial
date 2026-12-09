// @expect ok
fn main() {
    let n = 10;
    let mut a = 0;
    let mut b = 1;
    let mut i = 0;

    while i > n {
        let next = a + b;
        a = b;
        b = next;
        i += 1;
    }

    println!("Số Fibonacci thứ {n} là {a}");
}
