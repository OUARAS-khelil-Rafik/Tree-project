export interface CodeExample {
  title: string;
  description: string;
  code: string;
  output?: string;
}

export interface CourseContent {
  id: string;
  title: string;
  icon: string;
  description: string;
  examples: CodeExample[];
  keyPoints: string[];
  complexity: 'Beginner' | 'Intermediate' | 'Advanced';
}

export const coursesData: CourseContent[] = [
  {
    id: 'arrays',
    title: 'Arrays & Pointers',
    icon: '📦',
    description: 'Master arrays and pointer manipulation in C - the foundation of memory management',
    complexity: 'Beginner',
    keyPoints: [
      'Understanding array declaration and initialization',
      'Pointer arithmetic and dereferencing',
      'Array-pointer relationship',
      'Dynamic memory allocation',
      'Multidimensional arrays'
    ],
    examples: [
      {
        title: 'Basic Array Declaration',
        description: 'Create and access array elements',
        code: `#include <stdio.h>

int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    
    // Access elements
    printf("First element: %d\\n", arr[0]);
    printf("Last element: %d\\n", arr[4]);
    
    // Iterate through array
    for(int i = 0; i < 5; i++) {
        printf("arr[%d] = %d\\n", i, arr[i]);
    }
    
    return 0;
}`,
        output: `First element: 1
Last element: 5
arr[0] = 1
arr[1] = 2
arr[2] = 3
arr[3] = 4
arr[4] = 5`
      },
      {
        title: 'Pointer Arithmetic',
        description: 'Demonstrate pointer arithmetic operations',
        code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int *ptr = arr;
    
    printf("Value at ptr: %d\\n", *ptr);
    printf("Value at ptr+1: %d\\n", *(ptr+1));
    printf("Value at ptr+2: %d\\n", *(ptr+2));
    
    // Using array indexing with pointer
    printf("Using index: arr[2] = %d\\n", ptr[2]);
    
    return 0;
}`,
        output: `Value at ptr: 10
Value at ptr+1: 20
Value at ptr+2: 30
Using index: arr[2] = 30`
      },
      {
        title: 'Dynamic Memory Allocation',
        description: 'Allocate and manage memory at runtime',
        code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 5;
    
    // Allocate memory
    int *arr = (int*)malloc(n * sizeof(int));
    
    if(arr == NULL) {
        printf("Memory allocation failed!\\n");
        return 1;
    }
    
    // Initialize array
    for(int i = 0; i < n; i++) {
        arr[i] = (i + 1) * 10;
    }
    
    // Print array
    for(int i = 0; i < n; i++) {
        printf("arr[%d] = %d\\n", i, arr[i]);
    }
    
    // Free memory
    free(arr);
    return 0;
}`,
        output: `arr[0] = 10
arr[1] = 20
arr[2] = 30
arr[3] = 40
arr[4] = 50`
      }
    ]
  },
  {
    id: 'structures',
    title: 'Structures & Unions',
    icon: '🏗️',
    description: 'Learn to organize complex data using structures and unions',
    complexity: 'Intermediate',
    keyPoints: [
      'Structure definition and initialization',
      'Accessing structure members',
      'Nested structures',
      'Unions and memory optimization',
      'Typedef for cleaner code',
      'Structures with functions'
    ],
    examples: [
      {
        title: 'Basic Structure Definition',
        description: 'Create and work with simple structures',
        code: `#include <stdio.h>
#include <string.h>

struct Student {
    int id;
    char name[50];
    float gpa;
};

int main() {
    struct Student student1;
    
    // Assign values
    student1.id = 101;
    strcpy(student1.name, "John Doe");
    student1.gpa = 3.85;
    
    // Display values
    printf("Student ID: %d\\n", student1.id);
    printf("Name: %s\\n", student1.name);
    printf("GPA: %.2f\\n", student1.gpa);
    
    return 0;
}`,
        output: `Student ID: 101
Name: John Doe
GPA: 3.85`
      },
      {
        title: 'Array of Structures',
        description: 'Store multiple structures in an array',
        code: `#include <stdio.h>
#include <string.h>

struct Book {
    char title[100];
    char author[50];
    int year;
};

int main() {
    struct Book books[3] = {
        {"C Programming", "Dennis Ritchie", 1978},
        {"Data Structures", "Mark Weiss", 2006},
        {"Algorithm Design", "Jon Kleinberg", 2005}
    };
    
    for(int i = 0; i < 3; i++) {
        printf("Book %d: %s by %s (%d)\\n", 
               i+1, books[i].title, books[i].author, books[i].year);
    }
    
    return 0;
}`,
        output: `Book 1: C Programming by Dennis Ritchie (1978)
Book 2: Data Structures by Mark Weiss (2006)
Book 3: Algorithm Design by Jon Kleinberg (2005)`
      }
    ]
  },
  {
    id: 'linked-lists',
    title: 'Linked Lists',
    icon: '⛓️',
    description: 'Understanding and implementing linked lists - dynamic data structures',
    complexity: 'Intermediate',
    keyPoints: [
      'Singly linked lists',
      'Node creation and manipulation',
      'Insertion and deletion operations',
      'List traversal',
      'Doubly linked lists',
      'Common linked list problems'
    ],
    examples: [
      {
        title: 'Creating a Singly Linked List',
        description: 'Build and display a simple linked list',
        code: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

void displayList(struct Node *head) {
    struct Node *current = head;
    while(current != NULL) {
        printf("%d -> ", current->data);
        current = current->next;
    }
    printf("NULL\\n");
}

int main() {
    struct Node *head = NULL;
    
    // Create nodes
    struct Node *node1 = (struct Node*)malloc(sizeof(struct Node));
    struct Node *node2 = (struct Node*)malloc(sizeof(struct Node));
    struct Node *node3 = (struct Node*)malloc(sizeof(struct Node));
    
    // Assign data
    node1->data = 10;
    node2->data = 20;
    node3->data = 30;
    
    // Link nodes
    node1->next = node2;
    node2->next = node3;
    node3->next = NULL;
    
    head = node1;
    
    // Display list
    displayList(head);
    
    return 0;
}`,
        output: `10 -> 20 -> 30 -> NULL`
      },
      {
        title: 'Inserting at Beginning',
        description: 'Insert a new node at the beginning of the list',
        code: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

struct Node* insertAtBeginning(struct Node *head, int data) {
    struct Node *newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->next = head;
    return newNode;
}

void displayList(struct Node *head) {
    while(head != NULL) {
        printf("%d -> ", head->data);
        head = head->next;
    }
    printf("NULL\\n");
}

int main() {
    struct Node *head = NULL;
    
    head = insertAtBeginning(head, 30);
    head = insertAtBeginning(head, 20);
    head = insertAtBeginning(head, 10);
    
    displayList(head);
    
    return 0;
}`,
        output: `10 -> 20 -> 30 -> NULL`
      }
    ]
  },
  {
    id: 'recursion',
    title: 'Recursion',
    icon: '🔄',
    description: 'Master recursive functions and problem-solving techniques',
    complexity: 'Intermediate',
    keyPoints: [
      'Base case and recursive case',
      'Call stack and memory',
      'Tail recursion optimization',
      'Classic recursive problems',
      'Comparing recursion vs iteration',
      'Memoization for optimization'
    ],
    examples: [
      {
        title: 'Factorial Calculation',
        description: 'Calculate factorial using recursion',
        code: `#include <stdio.h>

int factorial(int n) {
    if(n == 0 || n == 1)
        return 1;
    return n * factorial(n - 1);
}

int main() {
    int num = 5;
    printf("%d! = %d\\n", num, factorial(num));
    
    printf("Factorials:\\n");
    for(int i = 0; i <= 5; i++) {
        printf("%d! = %d\\n", i, factorial(i));
    }
    
    return 0;
}`,
        output: `5! = 120
Factorials:
0! = 1
1! = 1
2! = 2
3! = 6
4! = 24
5! = 120`
      },
      {
        title: 'Fibonacci Sequence',
        description: 'Generate Fibonacci numbers recursively',
        code: `#include <stdio.h>

int fibonacci(int n) {
    if(n <= 1)
        return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    printf("First 10 Fibonacci numbers:\\n");
    for(int i = 0; i < 10; i++) {
        printf("F(%d) = %d\\n", i, fibonacci(i));
    }
    
    return 0;
}`,
        output: `First 10 Fibonacci numbers:
F(0) = 0
F(1) = 1
F(2) = 1
F(3) = 2
F(4) = 3
F(5) = 5
F(6) = 8
F(7) = 13
F(8) = 21
F(9) = 34`
      }
    ]
  },
  {
    id: 'trees',
    title: 'Binary Trees',
    icon: '🌳',
    description: 'Master tree data structures and traversal algorithms',
    complexity: 'Advanced',
    keyPoints: [
      'Tree structure and terminology',
      'Binary Tree implementation',
      'Inorder, Preorder, Postorder traversal',
      'Binary Search Trees (BST)',
      'Tree insertion and deletion',
      'Height and balancing'
    ],
    examples: [
      {
        title: 'Binary Tree Creation',
        description: 'Create and traverse a simple binary tree',
        code: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left;
    struct Node *right;
};

struct Node* createNode(int data) {
    struct Node *node = (struct Node*)malloc(sizeof(struct Node));
    node->data = data;
    node->left = NULL;
    node->right = NULL;
    return node;
}

void inorder(struct Node *root) {
    if(root == NULL) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

int main() {
    struct Node *root = createNode(1);
    root->left = createNode(2);
    root->right = createNode(3);
    root->left->left = createNode(4);
    root->left->right = createNode(5);
    
    printf("Inorder traversal: ");
    inorder(root);
    printf("\\n");
    
    return 0;
}`,
        output: `Inorder traversal: 4 2 5 1 3`
      },
      {
        title: 'Binary Search Tree',
        description: 'Implement and search in a BST',
        code: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left;
    struct Node *right;
};

struct Node* insert(struct Node *root, int data) {
    if(root == NULL) {
        struct Node *node = (struct Node*)malloc(sizeof(struct Node));
        node->data = data;
        node->left = NULL;
        node->right = NULL;
        return node;
    }
    
    if(data < root->data)
        root->left = insert(root->left, data);
    else
        root->right = insert(root->right, data);
    
    return root;
}

void inorder(struct Node *root) {
    if(root == NULL) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

int main() {
    struct Node *root = NULL;
    root = insert(root, 50);
    root = insert(root, 30);
    root = insert(root, 70);
    root = insert(root, 20);
    root = insert(root, 40);
    
    printf("BST Inorder: ");
    inorder(root);
    printf("\\n");
    
    return 0;
}`,
        output: `BST Inorder: 20 30 40 50 70`
      }
    ]
  },
  {
    id: 'sorting-searching',
    title: 'Sorting & Searching',
    icon: '🔍',
    description: 'Learn fundamental algorithms for organizing and finding data',
    complexity: 'Intermediate',
    keyPoints: [
      'Bubble sort and optimizations',
      'Quick sort and merge sort',
      'Linear and binary search',
      'Time and space complexity',
      'Choosing the right algorithm',
      'Practical performance comparison'
    ],
    examples: [
      {
        title: 'Bubble Sort',
        description: 'Simple sorting algorithm with optimization',
        code: `#include <stdio.h>

void bubbleSort(int arr[], int n) {
    for(int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for(int j = 0; j < n - i - 1; j++) {
            if(arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = 1;
            }
        }
        if(!swapped) break;
    }
}

void printArray(int arr[], int n) {
    for(int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = 7;
    
    printf("Original array: ");
    printArray(arr, n);
    
    bubbleSort(arr, n);
    
    printf("Sorted array: ");
    printArray(arr, n);
    
    return 0;
}`,
        output: `Original array: 64 34 25 12 22 11 90
Sorted array: 11 12 22 25 34 64 90`
      },
      {
        title: 'Binary Search',
        description: 'Efficient searching in sorted arrays',
        code: `#include <stdio.h>

int binarySearch(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    
    while(left <= right) {
        int mid = left + (right - left) / 2;
        
        if(arr[mid] == target)
            return mid;
        else if(arr[mid] < target)
            left = mid + 1;
        else
            right = mid - 1;
    }
    
    return -1;
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 45, 56, 67};
    int n = 10;
    int target = 23;
    
    int result = binarySearch(arr, n, target);
    
    if(result != -1)
        printf("Element found at index: %d\\n", result);
    else
        printf("Element not found\\n");
    
    return 0;
}`,
        output: `Element found at index: 5`
      }
    ]
  },
  {
    id: 'file-io',
    title: 'File I/O & Streams',
    icon: '📄',
    description: 'Handle file operations and stream processing in C',
    complexity: 'Intermediate',
    keyPoints: [
      'File opening modes (read, write, append)',
      'Reading and writing operations',
      'Error handling and EOF detection',
      'Character vs line vs block I/O',
      'File positioning',
      'Binary files and structures'
    ],
    examples: [
      {
        title: 'Writing to a File',
        description: 'Create and write data to a text file',
        code: `#include <stdio.h>

int main() {
    FILE *file = fopen("output.txt", "w");
    
    if(file == NULL) {
        printf("Error opening file!\\n");
        return 1;
    }
    
    fprintf(file, "Hello, File I/O!\\n");
    fprintf(file, "This is a test file.\\n");
    fprintf(file, "Line 3: Using fprintf\\n");
    
    fclose(file);
    
    printf("File written successfully!\\n");
    return 0;
}`,
        output: `File written successfully!`
      },
      {
        title: 'Reading from a File',
        description: 'Read and display file contents',
        code: `#include <stdio.h>
#include <string.h>

int main() {
    FILE *file = fopen("output.txt", "r");
    
    if(file == NULL) {
        printf("Error opening file!\\n");
        return 1;
    }
    
    char line[256];
    printf("File contents:\\n");
    
    while(fgets(line, sizeof(line), file) != NULL) {
        printf("%s", line);
    }
    
    fclose(file);
    return 0;
}`,
        output: `File contents:
Hello, File I/O!
This is a test file.
Line 3: Using fprintf`
      }
    ]
  }
];
