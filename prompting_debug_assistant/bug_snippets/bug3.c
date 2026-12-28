#include <stdio.h>

int sum_array(int arr[], int size) {
    int total = 0;
    int i;

    for (i = 0; i <= size; i++) {
        total += arr[i];
    }

    return total;
}

int main(void) {
    int numbers[] = {10, 20, 30, 40, 50};
    int count = sizeof(numbers) / sizeof(numbers[0]);
    int result = sum_array(numbers, count);

    printf("Sum: %d\n", result);
    return 0;
}
