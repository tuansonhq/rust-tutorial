// @expect compile_fail E0425
fn main() {
    {
        let message = String::from("Bên trong khối");
        println!("{message}");
    }

    println!("{message} vẫn còn dùng được");
}
