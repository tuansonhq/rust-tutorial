// @expect ok
fn main() {
    let s1 = String::from("hello");

    let len = calculate_length(&s1);

    println!("Độ dài của '{s1}' là {len}.");
}

fn calculate_length(s: &String) -> usize { // s là reference tới một String
    s.len()
} // s ra khỏi scope. Nhưng s không sở hữu thứ nó trỏ tới, nên String không bị drop.
