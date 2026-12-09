// @expect compile_fail E0425
fn main() {
    {
        let s = "hello";
        println!("{s}");
    }

    println!("{s}");
}
