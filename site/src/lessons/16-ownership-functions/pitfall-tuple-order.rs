// @expect compile_fail E0308
fn main() {
    let s1 = String::from("hello");

    let (s2, len) = calculate_length(s1);

    println!("Độ dài của '{s2}' là {len}.");
}

fn calculate_length(s: String) -> (String, usize) {
    let length = s.len();

    (length, s)
}
