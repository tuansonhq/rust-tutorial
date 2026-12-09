// @expect compile_fail E0382
fn main() {
    let s1 = String::from("ownership");

    let len = calculate_length(s1);

    println!("'{s1}' dài {len} byte");
}

fn calculate_length(s: String) -> usize {
    s.len()
}
