// @expect compile_fail E0382
fn main() {
    let word = String::from("Rust");

    print_twice(word);

    println!("Còn: {word}");
}

fn print_twice(s: String) {
    println!("{s} {s}");
}
