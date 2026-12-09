// @expect compile_fail E0308
fn main() {
    let mut spaces = "   ";
    spaces = spaces.len();
}
