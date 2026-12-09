// @expect compile_fail E0308
fn main() {
    let name = String::from("Lan");

    let n = count_letters(name);

    println!("{name} có {n} chữ cái");
}

fn count_letters(s: &String) -> usize {
    s.len()
}
