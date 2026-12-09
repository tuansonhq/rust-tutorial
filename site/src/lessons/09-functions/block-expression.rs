// @expect ok
fn main() {
    let y = {
        let x = 3;
        x + 1
    };

    println!("Giá trị của y là: {y}");
}
