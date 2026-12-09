// @expect compile_fail E0308
fn main() {
    let number = 3;

    if number {
        println!("number là ba");
    }
}
