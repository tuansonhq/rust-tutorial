// @expect ok
fn main() {
    let mut n = 1;

    let result = loop {
        n *= 3;
        if n > 20 {
            break n;
        }
    };

    println!("{result}");
}
