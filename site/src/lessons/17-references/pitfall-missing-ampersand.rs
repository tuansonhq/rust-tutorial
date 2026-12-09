// @expect compile_fail E0308
fn main() {
    let s1 = String::from("hello");

    let len = calculate_length(s1);

    println!("Độ dài là {len}.");
}

fn calculate_length(s: &String) -> usize {
    s.len()
}
