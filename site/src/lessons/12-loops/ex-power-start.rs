// @expect compile_fail E0277
fn main() {
    let mut power = 1;

    let result = loop {
        power *= 2;
        if power > 1000 {
            break;
        }
    };

    println!("Luỹ thừa đầu tiên của 2 vượt 1000 là {result}");
}
