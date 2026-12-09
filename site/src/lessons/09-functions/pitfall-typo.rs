// @expect compile_fail E0425
fn main() {
    another_funtion();
}

fn another_function() {
    println!("Một hàm khác.");
}
