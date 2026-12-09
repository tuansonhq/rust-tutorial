// @expect ok
fn min_max(numbers: [i32; 5]) -> (i32, i32) {
    let mut min = numbers[0];
    let mut max = numbers[0];

    for n in numbers {
        if n < min {
            min = n;
        }
        if n > max {
            max = n;
        }
    }

    (min, max)
}

fn main() {
    let (min, max) = min_max([7, 3, 9, 4, 8]);
    println!("Nhỏ nhất: {min}, lớn nhất: {max}");
}
