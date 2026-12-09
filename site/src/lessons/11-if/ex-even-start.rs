// @expect compile_fail E0308
fn main() {
    let number = 6;

    if number % 2 {
        println!("{number} là số chẵn");
    } else {
        println!("{number} là số lẻ");
    }
}
