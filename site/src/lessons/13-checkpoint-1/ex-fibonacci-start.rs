// @expect ok
fn fibonacci(n: u32) -> u64 {
    let mut a = 0;
    let mut b = 1;

    for _ in 0..n {
        let next = a + b;
        a = b;
        b = next;
    }

    b
}

fn main() {
    for n in [1, 2, 10] {
        println!("F({n}) = {}", fibonacci(n));
    }
}
