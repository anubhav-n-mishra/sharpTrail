<!-- Course guide   /   December 2026 -->
# C# and .NET backend development

Start with an empty editor. Finish by building, testing, deploying and diagnosing a service on the Microsoft stack.

### Who this is for

No programming background is assumed. The target role is a C# backend developer working with ASP.NET Core, SQL Server and Azure. This is an independent syllabus. It does not represent Microsoft hiring criteria or a certification exam.

### The learning sequence

Stages 01-04 cover the first program through object design. Stages 05-09 develop fluency in data, asynchronous work and advanced C#. Stages 10-14 cover engineering, databases, APIs and security. Stages 15-18 cover production systems, delivery and upgrades.

### How to study

Each numbered unit can become several small lessons. Predict an outcome, inspect a worked example, make a change, debug a failure and solve a different task without hints. Finish each stage with its practical check. Revisit one earlier bug each week.

### Which version to use

Use the serviced .NET 10 LTS SDK, net10.0, C# 14, ASP.NET Core 10 and EF Core 10 for core work. Use the target framework's default language version. Stage 18 uses a separate .NET 11 SDK and net11.0 project for C# 15. Keep preview switches off.

### What counts as progress

Save a working repository, test evidence and a short explanation for each project. Experienced learners can attempt a stage check first and use failed cases to select lessons. Deep dives are marked so a beginner can return to them later.

### Review scope

Official references linked throughout were checked on 13 December 2026. The order, workload, example cases and grading rules are course design choices. Examples are specifications for future lessons. They have not been executed as a course.

**Primary reading**  
[.NET support](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core) · [Language defaults](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-versioning) · [EF Core 10](https://learn.microsoft.com/en-us/ef/core/what-is-new/ef-core-10.0/whatsnew) · [.NET 11](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/overview)

---

<!-- Course map   /   Planning estimates -->
## Course map - A route through the syllabus

The numbered stages contain 90 units. The estimates below include exercises and projects. Adjust them after a diagnostic task or a pilot cohort.

### 01-03  /  First programs     30-45 hours

Start with the compiler and a debugger. Practice values, text, decisions, loops and methods. Complete the checkout calculator. A new learner should be able to read a small method aloud and trace it by hand.

### 04-07  /  Core C#     55-80 hours

Model objects, choose collections, query data and persist files. Complete the library desk. Explain what gets copied, when a query executes and what happens after a restart.

### 08-10  /  Engineering     45-70 hours

Coordinate asynchronous work, study the runtime and write tests across projects. Finish the importer. Use an unfamiliar repository to practice navigating references, debugging and reviewing a small change.

### 11-14  /  Backend     80-115 hours

Learn SQL Server, EF Core, HTTP, ASP.NET Core and access control. Complete the stock ledger and protected API. Demonstrate the difference between checking a request and protecting a database invariant.

### 15-18  /  Production     60-90 hours

Add reliable fulfillment, choose service boundaries, deploy and diagnose a regression. Compare C# 14 and 15. Defer optional specialization labs if they do not match the target job.

### Capstone and review     40-60 hours

Build the room booking service independently. The whole path is an estimated 310-460 hours, or 31-46 weeks at 10 hours per week, excluding electives. Read the project briefs before starting each related stage.

**Primary reading**  
[CLI](https://learn.microsoft.com/en-us/dotnet/core/tools/) · [Language reference](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/) · [ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/?view=aspnetcore-10.0)

---

<!-- Stage 01   /   Starting from zero -->
## Stage 01 - From source to a running program

Start here. Identify which tool reads your code, which project it belongs to and where to look when it fails.

### 01.1  The moving parts

Distinguish C#, .NET, the SDK, runtime, libraries, compiler, editor and shell. Follow a normal build from source to an assembly with IL and metadata, then runtime execution with JIT compilation. Recognize AOT as another deployment model.

### 01.2  First run

Check dotnet --info and dotnet --list-sdks. Use dotnet new console, build and run. Locate Program.cs, the project file, bin and obj. Change a greeting, save it and verify that the rebuilt program prints it.

### 01.3  Reading syntax

Identify keywords, identifiers, case sensitivity, literals, comments, whitespace, expressions, statements, semicolons, blocks and scope. Compare top-level statements with an explicit Program.Main. Inspect implicit usings and namespaces.

### 01.4  Console interaction

Use Write, WriteLine, ReadLine, interpolation, command-line arguments and exit codes. Distinguish standard output, error and input. End a prompt safely on a blank line or end of input.

### 01.5  A repeatable workflow

Open the folder in Visual Studio or VS Code with C# tooling. Locate diagnostics by file and line. Learn breakpoints, step over, locals and stop. Initialize Git, ignore generated output, inspect a diff and commit a working change.

### Stage check

Rebuild from a fresh folder. Correct a misspelled Console call and a missing delimiter. Explain why a successful build can still print the wrong greeting. Hand in the source, commands and a sample transcript.

**Primary reading**  
[.NET CLI](https://learn.microsoft.com/en-us/dotnet/core/tools/) · [C# tour](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview) · [Project SDK](https://learn.microsoft.com/en-us/dotnet/core/project-sdk/overview) · [Debugging](https://code.visualstudio.com/docs/csharp/debugging) · [Git](https://git-scm.com/book/en/v2)

---

<!-- Stage 02   /   Foundations -->
## Stage 02 - Values, expressions and decisions

After Stage 01, write a price calculator and account for every value it produces.

### 02.1  Types and storage

Declare variables and constants. Explore definite assignment, default values, var and explicit types. Compare signed and unsigned integers, native-sized integers, float, double, decimal, bool, char, string and object. Choose literal suffixes.

### 02.2  Conversions and arithmetic

Practice implicit and explicit conversions, parsing, TryParse, integer division, remainder, rounding, overflow and checked or unchecked contexts. Compare 5 / 2 with 5m / 2. Decide when to round a monetary result and state the policy.

### 02.3  Text and formatting

Use escapes, verbatim and raw strings, interpolation, composite formatting, alignment and culture. Compare ordinal and linguistic text comparisons. Separate UTF-16 code units from user-perceived characters. Build a receipt.

### 02.4  Operators and branching

Read precedence, associativity, assignment, comparison, short-circuit logic, bitwise operations, shifts and the conditional operator. Trace if, else if, else, switch statements, switch expressions and guards. Check a boundary at exactly 100.

### 02.5  Missing values

Distinguish int? from nullable reference annotations. Use is null, is not null, ?., ?? and ??=. Follow compiler flow analysis. Explain why the null-forgiving operator suppresses a warning but cannot prevent a runtime null dereference.

### Stage check

Compute a 10% discount on subtotals of 100 or more. Inputs 99, 100 and 125 give 99, 90 and 112.50 respectively. Reject negative quantities and malformed input. Handle end of input without retrying forever.

**Primary reading**  
[Type system](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/) · [Operators](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/) · [Nullability](https://learn.microsoft.com/en-us/dotnet/csharp/nullable-references) · [Statements](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/selection-statements)

---

<!-- Stage 03   /   Foundations -->
## Stage 03 - Loops, collections and methods

After Stage 02, turn a repeated calculation into small functions that another developer can test.

### 03.1  Repetition

Trace for, foreach, while and do-while. Use break, continue and early return. Examine nested loops and off-by-one mistakes. Predict how often an empty input executes the body. Recognize goto when reading existing code.

### 03.2  Arrays and sequences

Initialize and traverse arrays, jagged arrays and multidimensional arrays. Use indices from the end, ranges and slices. Compare a fixed array with `List<T>`. Contrast an array slice copy with a span view later in Stage 09.

### 03.3  Method contracts

Define signature, arguments, return type, void, local functions and expression bodies. Practice overload resolution, named and optional arguments, params and recursion with a base case. Extract a pure calculation from a console prompt.

### 03.4  Passing data

Separate passing a value from passing a variable by reference. Trace copying a number, copying a list reference, mutating a list and reassigning the parameter. Use out for TryParse. Compare ref, in and ref readonly parameters.

### 03.5  Errors and recovery

Distinguish invalid input from exceptional failure. Practice try, catch, filters, finally, throw, rethrow and custom exceptions. Keep useful context and preserve the original stack trace. Use the debugger to locate an out-of-range access.

### Stage check  /  Project A

Process several basket lines until the user finishes. Validate each entry independently. Refactor the total into a method. Demonstrate an empty basket, a boundary discount and a bad line followed by a good one.

**Primary reading**  
[Parameters](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/method-parameters) · [Collections](https://learn.microsoft.com/en-us/dotnet/standard/collections/) · [Exceptions](https://learn.microsoft.com/en-us/dotnet/standard/exceptions/best-practices-for-exceptions) · [Statements](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/iteration-statements)

---

<!-- Stage 04   /   Designing types -->
## Stage 04 - Classes, records and interfaces

After Stage 03, model a library loan so that invalid state changes are difficult to express.

### 04.1  Encapsulation

Organize namespaces, files, nested types and partial declarations. Use fields, properties, accessors, methods, constants, indexers, static members and access modifiers. Compare a private setter with a public field. Keep a loan's return operation explicit.

### 04.2  Construction

Practice instance, static and primary constructors, chaining, this, base, object and collection initializers, init and required. Check invariants at the boundary. Explain why a required member can still be given an invalid value.

### 04.3  Value and identity

Compare class, struct, readonly struct, record class and record struct. Trace copying, boxing, unboxing and mutation. Examine reference identity, value equality, hash codes, `IEquatable<T>` and shallow copies made by a with-expression.

### 04.4  Polymorphism

Use interfaces, abstract classes, inheritance, virtual methods, override, sealed and hiding with new. Explain runtime dispatch versus overloading. Implement two loan policies by composition. Read an explicit interface implementation.

### 04.5  Shape and state

Model states with enums and flags. Use tuples, deconstruction, anonymous types, positional, property, relational, logical, list and slice patterns. Match a nested loan and handle null or unexpected values. Compare a switch expression with a state transition method.

### Stage check

Issue a loan for an available copy and refuse a second issue. Return it once. Verify that a second return leaves the state unchanged. Explain why two copies of the same title need different identifiers.

**Primary reading**  
[Object design](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/) · [Records](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/records) · [Pattern matching](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/functional/pattern-matching) · [Type system](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/)

---

<!-- Stage 05   /   Data structures -->
## Stage 05 - Generics and algorithm choices

After Stage 04, choose a representation by examining operations, memory use and correctness.

### 05.1  Generic APIs

Write generic types, methods and interfaces. Explore inference, default(T), nullable annotations and constraints such as class, struct, notnull, unmanaged, new() and base or interface bounds. Design a typed lookup that reports a missing key.

### 05.2  Collections

Compare List, LinkedList, Dictionary, HashSet, Queue, Stack, PriorityQueue and sorted collections. Distinguish IEnumerable, ICollection, IList and read-only interfaces from immutable storage. Explore immutable and frozen collections for snapshots.

### 05.3  Equality and ordering

Use `IComparer<T>`, `IComparable<T>` and `IEqualityComparer<T>`. Choose a string comparer for identifiers. Show how duplicate keys and changes to hash-relevant fields affect lookups. Add a stable tie-break to a ranking.

### 05.4  Complexity in context

Measure linear scans, dictionary lookups, sorting and binary search. Explain expected versus worst-case cost, amortized growth and memory trade-offs. Practice two pointers, sliding windows, frequency maps and prefix sums.

### 05.5  Trees and graphs

Represent a folder tree and a prerequisite graph. Compare recursive and iterative depth-first search with breadth-first search. Track visited nodes, detect cycles and order prerequisites. Deep dive into heaps, dynamic programming and memoization.

### Stage check

Given book codes A, B, A, C, B, return the first repeated code A and count all three distinct codes. Justify a set or dictionary. Then find the fewest links between two nodes in an unweighted catalogue graph.

**Primary reading**  
[Generics](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/generics) · [Collections](https://learn.microsoft.com/en-us/dotnet/standard/collections/) · [Variance](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/concepts/covariance-contravariance/)

---

<!-- Stage 06   /   Functional techniques -->
## Stage 06 - Delegates, events and LINQ

After Stage 05, write queries you can explain and predict when their work actually happens.

### 06.1  Passing behavior

Define a delegate, pass method groups and use Action, Func and Predicate. Compare anonymous methods, expression and statement lambdas, static lambdas and closures. Trace a captured variable after it changes.

### 06.2  Events

Create an event with `EventHandler<TEventArgs>`. Subscribe, raise and unsubscribe. Inspect multicast invocation order and exception behavior. Find why a long-lived publisher can retain a subscriber. Distinguish an in-process notification from a durable message.

### 06.3  Enumeration

Implement an iterator with yield return and yield break. Follow GetEnumerator, MoveNext, Current and disposal. Separate deferred execution from streaming. Compare two enumerations of a changing source with a single materialized snapshot.

### 06.4  Query fluency

Use query and method syntax. Filter, project, flatten, sort, group, join and aggregate with Where, Select, SelectMany, OrderBy, ThenBy, GroupBy, Join, GroupJoin, Any, All and Sum. Compare First, Single and their default variants on zero or many matches.

### 06.5  Query boundaries

Practice DistinctBy, Chunk, set operators, ToLookup and ToDictionary. Contrast `IEnumerable<T>` delegates with `IQueryable<T>` expression trees. Explain why a method that works on objects can fail translation by a database provider.

### Stage check

From a list of loans, show every borrower and their overdue count, including zero. Sort by count then borrower ID. Add a late loan after creating the query. Predict the live result and the result of an earlier ToList snapshot.

**Primary reading**  
[Delegates](https://learn.microsoft.com/en-us/dotnet/csharp/delegates-overview) · [LINQ](https://learn.microsoft.com/en-us/dotnet/csharp/linq/) · [Expression trees](https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/expression-trees/)

---

<!-- Stage 07   /   Standard library -->
## Stage 07 - Files, time and reliable data

After Stage 06, build a console application that survives a restart and reports bad data clearly.

### 07.1  Files and streams

Use Path, Directory, File, Stream, StreamReader and StreamWriter. Explore relative paths, encodings, line endings, buffers and large files. Practice using declarations and try/finally. Decide which component owns each disposable resource.

### 07.2  JSON contracts

Read and write System.Text.Json with explicit serializer options. Map names, distinguish missing and null fields, validate after deserialization and consider unknown fields. Version a data format and read an older sample safely.

### 07.3  Dates and time

Choose DateOnly, TimeOnly, DateTime, DateTimeOffset and TimeSpan. Use TimeZoneInfo for regional rules. Contrast a local due date with an instant. Test ambiguous and invalid local times. Supply a controllable clock instead of relying on today's date.

### 07.4  Parsing and text

Use CultureInfo, TryParseExact, invariant machine formats and user-facing formatting. Compare StringBuilder, splitting and regular expressions with a timeout. Distinguish a simple delimiter exercise from a CSV file containing quotes and newlines.

### 07.5  Recovery

Handle missing files, denied access, truncated JSON, duplicate identifiers and interrupted writes. Validate a temporary copy before replacing saved data. Keep a recoverable previous version. Avoid logging borrower details on failure.

### Stage check  /  Project B

Save and reload two physical copies of one title. Import a corrupt file and prove the last valid state survives. On an agreed local date, list overdue loans without treating a loan due today as overdue.

**Primary reading**  
[File I/O](https://learn.microsoft.com/en-us/dotnet/standard/io/) · [JSON](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/overview) · [Dates and time](https://learn.microsoft.com/en-us/dotnet/standard/datetime/) · [Exceptions](https://learn.microsoft.com/en-us/dotnet/standard/exceptions/best-practices-for-exceptions)

---

<!-- Stage 08   /   Asynchronous work -->
## Stage 08 - Tasks, cancellation and concurrency

After Stage 07, process multiple files while keeping memory use bounded and stopping cleanly.

### 08.1  Asynchronous execution

Trace synchronous work before an incomplete await, continuations and exception propagation. Compare Task, `Task<T>`, `ValueTask<T>` and async void event handlers. Separate I/O waits from CPU work. Awaiting a task does not imply a new thread.

### 08.2  Coordinating tasks

Run independent work with WhenAll. Race with WhenAny and account for the remaining tasks. Distinguish cancellation from failure. Pass CancellationToken to dependencies, set time budgets, dispose token sources and await cleanup.

### 08.3  Threads and shared state

Explore the thread pool, shared mutable data, race conditions, deadlocks, starvation and sync-over-async. Compare lock, Monitor, Interlocked, SemaphoreSlim and concurrent collections. Use try/finally for release after successful acquisition.

### 08.4  Streams of work

Build an `IAsyncEnumerable<T>`, consume it with await foreach and release IAsyncDisposable resources with await using. Use bounded channels, backpressure, completion and producer errors. Explain why process memory cannot guarantee durable delivery.

### 08.5  Parallelism

Compare sequential processing, bounded task concurrency, Parallel.ForEachAsync and PLINQ. Measure throughput and peak in-flight operations. Deep dive into synchronization contexts, ConfigureAwait, memory visibility and thread-safe initialization.

### Stage check

Limit an importer to four concurrent reads. Cancel halfway and report completed, rejected and unfinished files separately. Demonstrate that no new work starts after cancellation is observed and all started operations are accounted for.

**Primary reading**  
[Async programming](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/) · [Parallelism](https://learn.microsoft.com/en-us/dotnet/standard/parallel-programming/) · [Channels](https://learn.microsoft.com/en-us/dotnet/core/extensions/channels) · [Cancellation](https://learn.microsoft.com/en-us/dotnet/standard/parallel-programming/task-cancellation)

---

<!-- Stage 09   /   Advanced C# -->
## Stage 09 - Language internals and performance

After Stage 08, explain what the compiler and runtime do for you. Complete the first three units now. The last two are specialist labs.

### 09.1  Expressive libraries

Design extension methods and C# 14 extension blocks. Compare conversions and operator overloads, including compound assignment. Explore static abstract interface members, generic math, default interface methods and covariance or contravariance for interfaces and delegates.

### 09.2  Reflection and tooling

Inspect assemblies, Type, metadata, attributes, typeof and nameof. Compare reflection, dynamic binding, generics and expression trees. Follow Roslyn syntax and semantic models into an analyzer, code fix and incremental source generator. Inspect generated code.

### 09.3  Lifetime and cost

Trace roots, reachability, generations, large objects, allocation pressure, finalization and disposal. Diagnose a retained event subscriber. Distinguish a resource leak from managed memory retention. Compare Debug and Release measurements after warm-up.

### 09.4  Deep dive into buffers

Compare `Span<T>`, `ReadOnlySpan<T>`, `Memory<T>`, stackalloc and `ArrayPool<T>`. Trace ref locals and returns, scoped lifetimes, ref structs and escape analysis. Check suspension boundaries and buffer ownership. Measure allocations before accepting a rewrite.

### 09.5  Deep dive into deployment

Read unsafe blocks, pointers, fixed, pinning and function pointers. Inspect P/Invoke, LibraryImport, marshaling and safe handles. Compare framework-dependent, self-contained, single-file, trimmed and Native AOT publishing. Investigate reflection warnings.

### Stage check

Compare two delimiter parsers on identical data. Document empty fields, malformed input and long rows. Prove the same behavior before comparing allocations. Explain one case where the simpler implementation should stay.

**Primary reading**  
[Generic math](https://learn.microsoft.com/en-us/dotnet/standard/generics/math) · [Roslyn](https://learn.microsoft.com/en-us/dotnet/csharp/roslyn-sdk/) · [GC](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/) · [Buffers](https://learn.microsoft.com/en-us/dotnet/standard/memory-and-spans/) · [Interop](https://learn.microsoft.com/en-us/dotnet/standard/native-interop/) · [Native AOT](https://learn.microsoft.com/en-us/dotnet/core/deploying/native-aot/)

---

<!-- Stage 10   /   Professional practice -->
## Stage 10 - Solutions, tests and team delivery

After Stage 08 and the core of Stage 09, turn a console program into a maintainable repository.

### 10.1  Real solutions

Create a solution with command-line, library and test projects. Read .slnx and existing .sln files, project references, SDK-style .csproj, target frameworks, build configurations, global.json and shared MSBuild properties. Trace restore, build, test, pack and publish.

### 10.2  Package discipline

Use NuGet sources, direct and transitive dependencies, semantic versioning, central package management and lock files. Review package origin, advisories and license information. Build a local package and test a consumer against a compatible update.

### 10.3  Design for change

Separate domain logic from I/O. Apply cohesion, coupling, SOLID principles and dependency inversion to an actual change. Compare a function with Strategy, Factory, Adapter and Decorator. Add an interface only where substitution or a boundary helps.

### 10.4  Automated tests

Use xUnit for course examples and read NUnit and MSTest equivalents. Write focused assertions, parameterized tests, fixtures, fakes and integration tests. Control time, order and random input. Diagnose a flaky test. Treat coverage as a clue to missed behavior.

### 10.5  Team workflow

Use branches, pull requests, small commits, reviews, merge conflict resolution, revert and bisect. Apply .editorconfig, nullable analysis, analyzers, XML documentation and dotnet format. Reproduce a bug, add a failing test, repair it and review the diff.

### Stage check  /  Project C

Deliver a cancellable importer with a reusable library and automated tests. From a fresh checkout, restore, build and run dotnet test. Make a reviewer reproduce a duplicate-row bug from a failing test before seeing the fix.

**Primary reading**  
[SDK selection](https://learn.microsoft.com/en-us/dotnet/core/tools/global-json) · [Project SDK](https://learn.microsoft.com/en-us/dotnet/core/project-sdk/overview) · [Test practices](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices) · [Test CLI](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-test) · [Git](https://git-scm.com/book/en/v2)

---

<!-- Stage 11   /   Databases -->
## Stage 11 - SQL Server before the ORM

After Stage 10, solve a data problem directly in T-SQL before expressing it in C#.

### 11.1  Relational design

Draw an entity relationship diagram. Model primary, alternate and foreign keys, nullability, unique and check constraints, one-to-many and many-to-many relationships. Normalize repeated data. Choose decimal precision, string lengths, collations and date types.

### 11.2  Querying

Use SELECT, WHERE, ORDER BY, DISTINCT, TOP, OFFSET and FETCH. Explore three-valued logic with NULL. Compare inner, outer and cross joins, UNION and UNION ALL. Preserve empty categories in aggregate reports. Design deterministic pagination.

### 11.3  Business reports

Combine GROUP BY, HAVING, CASE, EXISTS, subqueries, common table expressions, views and window functions. Use ROW_NUMBER with a deterministic tie-break. Compare a grouped total with a running total using an explicit window frame.

### 11.4  Writes and isolation

Practice INSERT, UPDATE, DELETE, stored procedures, transactions, rollback and error handling. Explore ACID, locking, row versioning, isolation levels, blocking and deadlocks with two sessions. Reproduce and fix a lost update.

### 11.5  Connecting from C#

Use Microsoft.Data.SqlClient, connection pooling, commands, parameters, DBNull, readers, timeouts and disposal. Explain why values must be parameterized and dynamic column names need a controlled mapping. Read actual execution plans and measure index costs.

### Stage check

List each product and its sold units, including unsold products. Explain COUNT(*) versus COUNT(child.Id) on a left join. Show how a transaction rolls back both stock and order changes after a simulated failure.

**Primary reading**  
[T-SQL](https://learn.microsoft.com/en-us/training/paths/get-started-querying-with-transact-sql/) · [Window functions](https://learn.microsoft.com/en-us/sql/t-sql/queries/select-over-clause-transact-sql?view=sql-server-ver17) · [Indexes](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide?view=sql-server-ver17) · [SqlClient](https://learn.microsoft.com/en-us/sql/connect/ado-net/introduction-microsoft-data-sqlclient-namespace)

---

<!-- Stage 12   /   Data access -->
## Stage 12 - Entity Framework Core in practice

After Stage 11, persist orders and prove the behavior against the database engine you intend to use.

### 12.1  Mapping

Connect EF Core 10 to SQL Server. Configure DbContext, DbSet, keys, relationships, precision, owned or complex types and delete behavior. Compare conventions, annotations and Fluent API. Read an existing schema with reverse engineering.

### 12.2  Change tracking

Follow entity states from query to SaveChangesAsync. Compare tracking, no-tracking and identity resolution. Update selected fields from a command model. Keep contexts short-lived and await each operation before reusing the same context.

### 12.3  Queries and scale

Review translated SQL. Project only needed columns, order and page results, inspect eager, explicit and lazy loading, count round trips and diagnose N+1. Compare split and single queries. Explore ExecuteUpdate and ExecuteDelete and the change tracker boundary.

### 12.4  Data integrity

Use transactions for related writes. Handle optimistic concurrency with a configured token such as SQL Server rowversion. Resolve DbUpdateConcurrencyException by reloading, merging or rejecting. Distinguish this from a duplicate key on insert.

### 12.5  Migrations and tests

Generate and inspect migrations, model snapshots and deployment scripts. Practice a staged rename with existing rows and a backup. Test relational behavior on isolated SQL Server data. SQLite and EF InMemory can behave differently from SQL Server.

### Stage check  /  Project D

Reserve the last unit from two independent contexts. Exactly one reservation succeeds and stock never goes negative. Produce the SQL, an automated race test, a repeatable database setup and an explanation of the losing request.

**Primary reading**  
[Context lifetime](https://learn.microsoft.com/en-us/ef/core/dbcontext-configuration/) · [Query costs](https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying) · [Concurrency](https://learn.microsoft.com/en-us/ef/core/saving/concurrency) · [Migration scripts](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/applying) · [Testing](https://learn.microsoft.com/en-us/ef/core/testing/choosing-a-testing-strategy)

---

<!-- Stage 13   /   Web development -->
## Stage 13 - HTTP and ASP.NET Core APIs

After Stage 12, expose the inventory rules through an API with predictable requests and responses.

### 13.1  HTTP foundations

Follow DNS, connections, TLS, HTTP requests, routing and responses. Read URLs, headers, media types, JSON and status codes. Distinguish safe from idempotent methods. Compare GET, POST, PUT, PATCH and DELETE. Replay requests with an HTTP file or curl.

### 13.2  Application startup

Trace WebApplication.CreateBuilder, service registration, Build, middleware, endpoints and Run. Explore Kestrel, environments, configuration precedence, options validation, structured logs and the DI container. Compare transient, scoped and singleton dependencies.

### 13.3  Minimal APIs

Use route templates, groups, constraints, binding from route, query, body, headers and services, filters, typed results and cancellation. Validate input explicitly in the first example. Return 201 with a Location header for a created resource and 404 for a missing one.

### 13.4  Controller APIs

Implement the same contract with ControllerBase, ApiController, attribute routing, model binding, validation, `ActionResult<T>` and filters. Compare automatic invalid-model responses with the explicit checks in the first lab. Keep business rules outside both endpoint styles.

### 13.5  Public contracts

Design DTOs, validation errors, Problem Details, exception handling, content negotiation, filtering, sorting, paging, versioning and deprecation. Generate an OpenAPI document and inspect it separately from any interactive documentation UI.

### Stage check

Run the same HTTP cases against both implementations. Verify a valid create and follow its Location. Exercise malformed input, a missing resource and a stock conflict. Assert response shape and persisted state as well as status.

**Primary reading**  
[HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html) · [ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/?view=aspnetcore-10.0) · [Minimal APIs](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis?view=aspnetcore-10.0) · [Controllers](https://learn.microsoft.com/en-us/aspnet/core/web-api/?view=aspnetcore-10.0) · [OpenAPI](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/openapi/overview?view=aspnetcore-10.0)

---

<!-- Stage 14   /   Security and verification -->
## Stage 14 - Identity, access and API testing

After Stage 13, show that each caller can perform only the operations allowed on their own resources.

### 14.1  Authentication

Separate user identity, client identity and permissions. Compare ASP.NET Core Identity for user management with Microsoft Entra ID as an identity provider. Study cookies, sessions, OAuth 2.0 authorization, OpenID Connect sign-in and authorization code flow with PKCE.

### 14.2  Token handling

Distinguish an ID token from an API access token. Configure supported JWT bearer middleware for a trusted issuer. Validate signature, issuer, audience and lifetime. Separate delegated scopes from app roles. Avoid storing credentials or tokens in source and logs.

### 14.3  Authorization

Use claims, roles, policies, requirements, handlers and resource ownership checks. Derive tenant identity from trusted context and scope database access accordingly. Test object-level access and field-level updates. Document whether a forbidden resource is concealed.

### 14.4  Application protection

Map trust boundaries. Cover HTTPS, CORS, cookie settings, CSRF, XSS, parameterized queries, input limits, file handling, safe outbound requests, rate limiting and dependency updates. Use development secrets locally and managed secret storage in production.

### 14.5  Integration tests

Host an API in tests with WebApplicationFactory. Use a deterministic test identity for policy tests and a separate bearer validation suite. Test invalid bodies, expiration, wrong audience, insufficient permissions, cross-tenant requests, cancellation and redacted server errors.

### Stage check  /  Project E

For a protected bearer endpoint using an explicit forbid policy, show 401 for missing credentials, 403 for an authenticated caller lacking permission and 200 for the owner. Verify denied writes leave the database unchanged.

**Primary reading**  
[JWT validation](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/configure-jwt-bearer-authentication?view=aspnetcore-10.0) · [Resource access](https://learn.microsoft.com/en-us/aspnet/core/security/authorization/resourcebased?view=aspnetcore-10.0) · [Security](https://learn.microsoft.com/en-us/aspnet/core/security/?view=aspnetcore-10.0) · [Entra ID](https://learn.microsoft.com/en-us/entra/identity-platform/scenario-protected-web-api-overview) · [API tests](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0)

---

<!-- Stage 15   /   Production services -->
## Stage 15 - Workers, caching and resilience

After Stage 14, handle slow external systems, background jobs and duplicate requests without corrupting data.

### 15.1  Outbound HTTP

Use HttpClient through IHttpClientFactory with typed or named clients. Trace handler lifetimes, DNS refresh, timeouts, cancellation and errors. Set a total time budget. Test against a controlled downstream service that returns a slow response or 503.

### 15.2  Retry decisions

Compare retries with jitter, circuit breakers, concurrency limits and fallback. Classify transient and permanent errors. Honor Retry-After where appropriate. Design idempotency keys and persistent deduplication for repeatable creates. Test response loss after commit.

### 15.3  Hosted work

Use Generic Host, IHostedService, BackgroundService and periodic work. Create a scope for scoped dependencies in a worker. Handle graceful shutdown, overlapping runs and failed jobs. Compare an in-memory queue with durable work storage.

### 15.4  Caching

Compare memory, distributed, hybrid, response and output caching. Implement cache-aside with expiration, invalidation and protection from concurrent refills. Include tenant and permission scope as needed. Avoid shared caching of private responses.

### 15.5  Capacity

Choose a rate limit by caller and workload. Study 429 responses, bounded queues, backpressure, pagination, request size limits and load shedding. Compare CPU saturation, thread pool starvation and exhausted database connections with measurements.

### Stage check  /  Project F

Simulate a successful write followed by a lost response. Retry with the same key and payload and retrieve the original result. Reject the same key with a different payload. Restart the worker during a job and show recovery.

**Primary reading**  
[HTTP resilience](https://learn.microsoft.com/en-us/dotnet/core/resilience/http-resilience) · [Workers](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services?view=aspnetcore-10.0) · [Service lifetimes](https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection/service-lifetimes) · [Caching](https://learn.microsoft.com/en-us/aspnet/core/performance/caching/overview?view=aspnetcore-10.0) · [Rate limiting](https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit?view=aspnetcore-10.0)

---

<!-- Stage 16   /   Architecture -->
## Stage 16 - Boundaries and distributed systems

After Stage 15, justify when an additional process, database or message broker is worth operating.

### 16.1  Modular design

Start with one deployable application. Compare layered, clean and vertical-slice structures. Group code by business capability. Apply domain vocabulary, entities, value objects, aggregates, invariants and bounded contexts to the inventory case.

### 16.2  Communication

Compare request-response and asynchronous messaging, HTTP APIs, gRPC with Protobuf and SignalR hubs. Design a use for each and account for client support, deadlines, schema evolution, reconnects and compatibility. Keep an ordinary HTTP client working.

### 16.3  Messaging

Use Azure Service Bus concepts for queues, topics, subscriptions, locks, settlement, redelivery, ordering and dead-letter handling. Document the message ID, business key and correlation ID separately. Trace two deliveries of the same business event.

### 16.4  Consistency

Store an outbox record with the business change in one local transaction. Publish separately and deduplicate consumption. Identify crash windows before and after publication. Compare eventual consistency, compensating actions and sagas with a local transaction.

### 16.5  Architecture lab

Evaluate read and write models, CQRS, event sourcing, partitioning and independently deployed services. Draw a system context and sequence diagram. Record the simplest viable design, alternatives, failure modes and a measurable reason to revisit the decision.

### Stage check

Walk through a crash immediately after broker acceptance but before the publisher updates its outbox. Explain why the message can arrive twice and prove the consumer's business effect occurs once. Document how an operator can recover a failed item.

**Primary reading**  
[Architectures](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures) · [Service Bus](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-messaging-overview) · [Outbox example](https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-outbox-cosmos) · [Patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) · [gRPC](https://learn.microsoft.com/en-us/aspnet/core/grpc/comparison?view=aspnetcore-10.0) · [SignalR](https://learn.microsoft.com/en-us/aspnet/core/signalr/introduction?view=aspnetcore-10.0)

---

<!-- Stage 17   /   Operations -->
## Stage 17 - Deploy, observe and recover

After Stage 16, take a service from a clean checkout to a monitored environment and practice recovery.

### 17.1  Publishing

Build Release artifacts. Inspect runtime identifiers, Linux process behavior, ports, TLS termination, reverse proxies and configuration. Create a multi-stage Docker build, use a non-root runtime user and run API and database locally. Explore Compose and Aspire orchestration.

### 17.2  Azure hosting

Deploy a lab API to Azure App Service with Azure SQL Database. Assign a managed identity and grant limited data access. Select Blob Storage for objects and Key Vault for retained secrets. Compare Container Apps, isolated-worker Functions and an always-running worker.

### 17.3  Delivery pipeline

Use GitHub Actions or Azure Pipelines for restore, build, tests, package audit, image or artifact publishing and staged deployment. Reuse the tested artifact. Practice infrastructure as code with Bicep, short-lived deployment credentials, approvals and rollback.

### 17.4  Observability

Correlate structured logs, metrics and distributed traces with OpenTelemetry and Azure Monitor Application Insights. Separate readiness from liveness. Define a service goal and track error rate, throughput and p95 latency. Trace a slow request to its database operation.

### 17.5  Incident exercise

Record a baseline, introduce a controlled slowdown and diagnose with counters, traces and a profiler. Practice backup restoration, backward-compatible schema changes and application rollback. Record impact, evidence, remediation and follow-up. Clean up cloud resources.

### Stage check

Release a change, detect a regression, identify the affected dependency and restore service. Submit a trace, pipeline run and recovery log. With no Azure access, rehearse locally and mark cloud deployment as pending until separately demonstrated.

**Primary reading**  
[Containers](https://learn.microsoft.com/en-us/dotnet/core/docker/build-container) · [App Service and SQL](https://learn.microsoft.com/en-us/azure/app-service/tutorial-dotnetcore-sqldb-app) · [Pipelines](https://learn.microsoft.com/en-us/azure/devops/pipelines/ecosystems/dotnet-core?view=azure-devops) · [OpenTelemetry](https://learn.microsoft.com/en-us/dotnet/core/diagnostics/observability-with-otel) · [Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable)

---

<!-- Stage 18   /   Version fluency -->
## Stage 18 - Modern C# and existing codebases

After the core stages, explain the effect of a framework upgrade and review a modern language feature in context.

### 18.1  Reading older code

Recognize .NET Framework, historical .NET Core, modern .NET and .NET Standard. Inspect project format, target framework, installed SDK, dependencies, Windows-only APIs and configuration. Map a legacy startup path before proposing a change.

### 18.2  Language history

Read examples from earlier releases using explicit Main, delegates, generics, LINQ, async, tuples, nullable annotations, records, global usings, file-scoped namespaces, raw strings, required members, primary constructors and collection expressions. Rewrite only with regression tests.

### 18.3  C# 14 audit

In net10.0, revisit extension members, field-backed properties, null-conditional assignment, nameof on unbound generics, span conversions, lambda parameter modifiers, partial events and constructors, compound assignment operators and file-based app directives.

### 18.4  C# 15 lab

Use a separate net11.0 project. Explore collection expression arguments, unions, closed hierarchies, extension indexers, labeled break and continue, and support for non-virtual static interface members on older runtimes. Keep preview memory safety work outside assessed examples.

### 18.5  Upgrade rehearsal

Inventory the baseline, pin an available SDK, read compatibility notes, check package and provider support, change one layer at a time and run contract, database and performance tests. Compare build output and deployment size. Keep a working fallback.

### Stage check

Implement a typed lookup result on the baseline. Revisit it with C# 15 unions and handle every case. Demonstrate identical public responses. Submit a compatibility matrix and justify keeping or postponing the upgrade.

**Primary reading**  
[Version history](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history) · [C# 14](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14) · [C# 15](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-15) · [Framework defaults](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-versioning) · [Upgrades](https://learn.microsoft.com/en-us/dotnet/core/porting/)

---

<!-- Project briefs   /   A to C -->
## Project briefs - Three console projects

Work from a brief before opening a solution. Keep the input, output and failure fixtures with the source so another learner can verify the result.

### A  /  Checkout calculator

After Stage 03. Accept item names, positive whole quantities and nonnegative decimal prices. Stop on a blank item name. Apply 10% off at 100 before tax. There is no tax in this exercise. Round the discounted total once to two decimals with midpoint ties away from zero.

### A  /  Acceptance cases

Two items at 35 and one at 30 give 100.00 before discount and 90.00 due. A total of 99.99 stays 99.99. An empty basket gives 0.00. Reject a quantity of zero without losing the existing basket. Add a transcript and a trace of the boundary branch.

### B  /  Library desk

After Stage 07. Track titles, physical copies, borrowers and loans. Issue, return, search and persist records in versioned JSON. Use unique copy IDs and an explicit business date. Separate file access from loan rules. Include a recoverable backup.

### B  /  Acceptance cases

On 13 December, an open loan due 12 December is late. One due 13 December is due today. A returned loan is excluded. A second checkout of the same copy fails. A different copy of that title remains eligible. Repeat after restarting and after a failed import.

### C  /  Import utility

After Stage 10. Build a CLI, library and test project. Read newline-delimited JSON records from several files. Validate IDs and amounts, report file and line for each bad record and cap concurrent reads. Define a deterministic winner for duplicate IDs using file name and line order.

### C  /  Acceptance cases

Use two files with six lines in total, three distinct valid rows, a repeat of one valid row and two malformed rows. Expect three accepted, one duplicate and two rejected. Reverse the read completion order and check the same outcome. Cancel a larger run and inspect cleanup.

**Primary reading**  
[Numeric operations](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/) · [JSON](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/overview) · [TimeProvider](https://learn.microsoft.com/en-us/dotnet/api/system.timeprovider?view=net-10.0) · [xUnit](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-csharp-with-xunit)

---

<!-- Project briefs   /   D to F -->
## Project briefs - One backend in three releases

Create a Git tag for each working release. Preserve the earlier tests as new boundaries are added.

### D  /  Stock ledger

After Stage 12. Model products, warehouses, stock balances and reservations. Enforce unique product and warehouse pairs. Use a nonnegative stock constraint and a concurrency strategy. Implement reserve and release with SQL Server and EF Core. Deliver a migration and seed data.

### D  /  Evidence

Start with stock of five. Reserve three, reject a further three and release the first reservation once. Expect five available at the end. Test concurrent attempts for the last unit. Show the SQL plan for a paged stock report before and after an index change.

### E  /  Protected orders API

After Stage 14. Expose create, fetch, list and cancel operations. Map a caller to an organization. Permit buyers to see their orders and grant warehouse staff a separate fulfillment permission. Add DTO validation, Problem Details, OpenAPI and a reproducible HTTP request pack.

### E  /  Evidence

Create a valid order and follow its Location. Expect 400 for an invalid quantity, 409 for insufficient stock, 401 without credentials and 403 for a known user lacking fulfillment rights. Return 404 for another organization's concealed order. Document the distinction and test all cases.

### F  /  Reliable fulfillment

Start after Stage 15 and extend in Stage 16. Persist a shipment request with an idempotency key scoped to the caller and operation. Commit an outbox entry with the order. Deliver to a worker and deduplicate by durable message ID in the same transaction as its local business change.

### F  /  Evidence

Repeat a create after losing the response. Crash the publisher after sending and redeliver a message. Verify one order and one local shipment record. Use a downstream idempotency contract for any external shipment. Demonstrate a dead-letter case, safe replay and a correlated trace.

**Primary reading**  
[EF transactions](https://learn.microsoft.com/en-us/ef/core/saving/transactions) · [API design](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design) · [Problem Details](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/error-handling-api?view=aspnetcore-10.0) · [Service Bus](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-messaging-overview)

---

<!-- Capstone   /   Independent assessment -->
## Capstone - Build a room booking service

Transfer the inventory and authorization lessons into a new domain. A company needs teams to reserve rooms across offices without conflicts.

### Milestone 1  /  Clarify the rules

Write user stories for employees, office managers and support staff. Define who may view, book and cancel. Choose fixed 30-minute slots and half-open intervals. A booking ending at 10 can be followed by one beginning at 10. Specify the office time zone and cancellation rules.

### Milestone 2  /  Protect the calendar

Store bookings and active slots in SQL Server. Enforce uniqueness on room and slot start within the tenant. Reserve every requested slot in one transaction. Release slots on cancellation and retain history. Require an explicit offset for ambiguous times and reject nonexistent local times.

### Milestone 3  /  Publish the contract

Design availability, book, list and cancel endpoints. Derive tenant access from verified identity. Document validation failures, retries, conflicts and concealed records. Include sample HTTP calls and a worker that sends reminders through a test notification provider.

### Milestone 4  /  Break it deliberately

Submit overlapping multi-slot bookings concurrently. Verify one winner and no stray slots from the losing transaction. Test adjacent requests, cancellation followed by rebooking, a forged tenant field, duplicate reminders, expired credentials and a service restart.

### Milestone 5  /  Deliver and operate

Provide source, schema diagram, migrations, tests, sample data, API description, pipeline, deployment notes, dashboard and recovery steps. Show one slow query, a measured improvement and a controlled rollback. Include a cost and cleanup plan for any cloud lab.

### Final review

Demo from a clean checkout. Change the maximum booking duration during review and add a regression test. Discuss a move to arbitrary durations, the limits of slot uniqueness, and how to migrate existing bookings. Defend one feature deliberately left out.

**Primary reading**  
[Time zones](https://learn.microsoft.com/en-us/dotnet/standard/datetime/) · [Transactions](https://learn.microsoft.com/en-us/ef/core/saving/transactions) · [Authorization](https://learn.microsoft.com/en-us/aspnet/core/security/authorization/resourcebased?view=aspnetcore-10.0) · [Tracing](https://learn.microsoft.com/en-us/dotnet/core/diagnostics/observability-with-otel)

---

<!-- Lesson design   /   Worked example 1 -->
## Lesson design - Why did the average become 2?

Stage 02. Learners know variables, output and the four arithmetic operations. The objective is to predict the type of an intermediate expression.

### Predict before running

Two reviewers give scores of 2 and 3. Ask what the following program prints and whether changing only the variable type on the left can recover a fraction.

### C#   /   Program.cs

```csharp
int total = 2 + 3;
int count = 2;
decimal average = total / count;
Console.WriteLine(average);
```

### Walk through it

The output is 2. Both operands of division are int, so the division produces the integer 2. Conversion to decimal happens after the fraction is already gone. Point to the operation in the debugger and inspect the two operands separately.

### Make one change

Use decimal average = (decimal)total / count; instead. The numeric result is 2.5. A cast around the completed division would still give 2. The printed decimal separator follows the active culture. Compare numeric results or choose an explicit output culture in the judge.

### Independent task

Calculate the mean of an unknown number of quiz results. For [3, 4, 4, 4], expect 3.75. For [0, 0], expect 0. For an empty input, return a clear no-scores result before dividing. Add a test that would fail if integer division came back.

### Recall and feedback

Ask what -5 / 2 produces with int operands. The answer is -2 because the quotient truncates toward zero. If a learner answers -3, ask them to compare truncation with rounding down. Revisit this in the SQL averages lesson.

**Primary reading**  
[Operators](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/) · [Type system](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/) · [Language reference](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/)

---

<!-- Lesson design   /   Worked example 2 -->
## Lesson design - Why did both reservations succeed?

Stages 12-14. Learners already understand transactions and HTTP. The objective is to preserve an inventory invariant across independent requests.

### Set the scene

The database contains one unit. Each request owns its own context. Both read 1 before either writes. Each validates quantity 1, calculates a new value of 0 and inserts a reservation. If both updates match only by ID, two reservations can exist while the final balance still says 0.

### Trace the failure

Use a synchronization point in the integration test so both reads finish first. Record request IDs, the values read, the update predicates and both commits. A test checking only the final quantity misses the bug. Count successful reservations too.

### One repair  /  T-SQL fragment

```sql
UPDATE Stock
SET Available = Available - @quantity
WHERE ProductId = @productId AND WarehouseId = @warehouseId
  AND @quantity > 0 AND Available >= @quantity;
```

### Complete the transaction

Assume one unique stock row per product and warehouse. Validate a positive integer first. Capture the modified row count immediately. Insert the reservation only for one updated row in the same transaction. Roll back both changes if the insert fails. Zero rows can also mean a missing product.

### Compare a second repair

Use a tracked EF entity and a SQL Server rowversion concurrency token. Save the balance change and reservation together. A stale update raises DbUpdateConcurrencyException. Re-read and re-evaluate availability before deciding whether to retry or return a conflict.

### Prove the contract

With an existing item, one unit and two different valid requests, expect one 201, one 409, zero remaining and one reservation. Repeat with stock of two and expect two successes. Verify a failed insert leaves the original balance intact.

**Primary reading**  
[SQL locking](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide?view=sql-server-ver17) · [EF concurrency](https://learn.microsoft.com/en-us/ef/core/saving/concurrency) · [Transactions](https://learn.microsoft.com/en-us/ef/core/saving/transactions) · [Integration tests](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0)

---

<!-- Workspace brief   /   Proposed behavior -->
## Workspace brief - A development environment for learning

Use Visual Studio and VS Code with C# tooling as workflow references. Start with one visible file and reveal the solution, debugger, tests and services as the course progresses.

### Navigation and context

Place Solution Explorer on the left, editor tabs and breadcrumbs in the center, an optional lesson or watch panel on the right and a resizable tool panel below. Show the active project, SDK, target framework, run profile, build configuration and branch when available.

### Editing

Support multiple files, unsaved indicators, autosave, undo, formatting, search across files and keyboard navigation. Require semantic completion, parameter help, hover types, references, go to definition, symbol rename and compiler diagnostics backed by the active project.

### Build and run

Provide separate Build, Run, Debug, Stop and Test actions. Show the equivalent command where applicable. Connect standard input, output and error to a terminal. Preserve raw diagnostics with code, path, line and column. A plain-language hint should sit beside the original message.

### Debugging

Offer real breakpoints, continue, step into, over and out, call stack, locals, watches and break on exception where the runtime supports them. Keep run output separate from debugger evaluation. Let learners reproduce the same stop in the exported local project.

### Tests and backend tools

Display discovered tests, filters, failures, expected and actual values, stack traces and rerun. Add an HTTP request editor with method, URL, headers, body, status and response time. Provide database fixtures, migration output, service logs and trace links in backend labs.

### Usability check

Complete a failing test, jump to its source, fix a symbol across files, inspect a local variable and rerun using only the keyboard. Support screen readers, contrast, adjustable type, zoom and visible focus. Collapse side panels on a narrow screen without hiding output.

**Primary reading**  
[Solution Explorer](https://code.visualstudio.com/docs/csharp/project-management) · [Editing](https://code.visualstudio.com/docs/csharp/navigate-edit) · [Debugger](https://code.visualstudio.com/docs/csharp/debugging) · [Testing](https://code.visualstudio.com/docs/csharp/testing)

---

<!-- Workspace brief   /   Execution and trust -->
## Workspace brief - Where the code should run

These are acceptance requirements for a future product. Each exercise must declare its runtime, supported features, required downloads and offline behavior.

### Mode 1  /  Quick experiments

A browser lab can target a verified subset of console exercises if a real compiler and runtime pass the lesson suite. Prototype multi-file compilation, standard input, cancellation, memory use and mobile startup first. Keep expected output clearly separate from actual execution.

### Mode 2  /  Full solution

Use a real .NET SDK through a learner-controlled local workspace or isolated development environment for restore, test discovery, debugging, arbitrary packages, Kestrel, workers and SQL Server. Preserve project references, launch profiles, settings templates and test fixtures on export.

### Mode 3  /  Cloud exercises

Offer explicit Azure labs for identity, storage, messaging and monitoring. Provide a local path with test substitutes where practical. Mark which behaviors still require a live service. Explain resource ownership, cost and cleanup before provisioning.

### Isolation and learner data

Run untrusted shared sessions in disposable isolated environments with time, CPU, memory, disk and network limits. Keep credentials outside submissions. Limit any local bridge to explicitly established sessions and selected workspaces. Separate learner files from reproducible fixtures.

### Offline and recovery

Show which lessons, reference material and runtime components are cached. Verify cold start, reconnect, interrupted saves and backup restoration. Offer per-file reset with undo and whole-solution export. Never claim that an uncached package or cloud dependency runs offline.

### Release check

Export a solution with API, library and tests. Restore, build and test from a clean checkout. Compare diagnostics and test outcomes with the learning environment. Stop an infinite loop without losing edits. For unavailable capabilities, provide a direct local handoff and exact prerequisites.

**Primary reading**  
[CLI workflow](https://learn.microsoft.com/en-us/dotnet/core/tools/) · [Solutions](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-sln) · [Roslyn](https://learn.microsoft.com/en-us/dotnet/csharp/roslyn-sdk/) · [Hosting](https://learn.microsoft.com/en-us/dotnet/core/extensions/generic-host) · [Aspire](https://learn.microsoft.com/en-us/dotnet/aspire/get-started/aspire-overview)

---

<!-- Assessment   /   Portfolio review -->
## Assessment - What a learner must demonstrate

Use this proposed rubric for the capstone. Award points for reproducible evidence. Keep the reasoning, failing cases and corrections alongside the final code.

### 25 points  /  Correctness

Award 10 for the main workflow, 10 for boundary and concurrency cases and 5 for clear errors. Ask the learner to trace one incorrect implementation and identify the first state that violates a rule.

### 20 points  /  Design and C#

Award 8 for clear types and boundaries, 6 for correct asynchronous work and resource ownership and 6 for readable, maintainable code. Ask for a small change without a rewrite and an explanation of a rejected alternative.

### 20 points  /  Data and tests

Award 8 for schema, transactions and migrations, 8 for repeatable unit and integration tests and 4 for meaningful performance evidence. Rebuild an empty database and upgrade a populated one.

### 15 points  /  Security

Award 6 for identity and permissions, 5 for tenant and object isolation and 4 for input, secrets and logging discipline. Require an explicit negative test for a user with valid credentials but the wrong permissions.

### 20 points  /  Delivery and explanation

Award 8 for automated delivery and a repeatable setup, 6 for observable operation and recovery and 6 for the walkthrough, diagrams and review response. Track live Azure demonstration separately if only a local environment is available.

### Proposed pass rule

Require 80 of 100 and a clean-checkout demonstration. A cross-tenant disclosure, committed live secret, reproducible double booking or silent data loss requires repair and retest regardless of score. Reassess the failed competency on a new variation.

**Primary reading**  
[Testing guidance](https://learn.microsoft.com/en-us/dotnet/core/testing/) · [Security](https://learn.microsoft.com/en-us/aspnet/core/security/?view=aspnetcore-10.0) · [Diagnostics](https://learn.microsoft.com/en-us/dotnet/core/diagnostics/) · [GitHub Actions](https://docs.github.com/en/actions/tutorials/build-and-test-code/net)

---

<!-- Further study   /   Role-specific options -->
## Further study - Choose a specialization

After the core path, extend the same portfolio with one focused assignment. These electives do not replace the backend assessment.

### Web and full stack

Study HTML, CSS, JavaScript, browser requests, forms and accessibility. Compare ASP.NET Core MVC, Razor Pages and Blazor components, rendering modes, state and JS interop. Build a booking calendar that handles validation, authorization and a slot taken during checkout.

### Azure application developer

Build a Blob Storage import with an isolated-worker Azure Function, a queue and a protected status endpoint. Compare triggers, bindings, retry handling, managed identity, Key Vault and infrastructure templates. Deploy twice from the same Bicep definition and verify cleanup.

### Distributed systems

Extract the reminder worker only after measuring the need. Study service discovery, gateways, distributed tracing, contract evolution, partitioning, consistency and disaster recovery. Compare a managed container service with Kubernetes. Practice replay and compensation after a partial failure.

### Performance and tooling

Profile allocations and hot paths under a representative load. Write a Roslyn diagnostic for one repeated team mistake and test its code fix. Explore generated serializers, trimming and Native AOT. Record portability, deployment size, startup cost and any compatibility loss.

### Existing Microsoft estates

Survey Windows services, IIS, older ASP.NET MVC and Web API applications, .NET Framework libraries, Windows authentication and incremental modernization. Inventory dependencies before moving one endpoint behind a tested compatibility boundary.

### Interview practice alongside projects

Use one unfamiliar coding problem, one SQL query and one debugging exercise per cycle. Discuss complexity, test cases and trade-offs aloud. Sketch a service under load and explain a real project decision, an incident, and what changed after review.

**Primary reading**  
[Blazor](https://learn.microsoft.com/en-us/aspnet/core/blazor/?view=aspnetcore-10.0) · [Functions](https://learn.microsoft.com/en-us/azure/azure-functions/dotnet-isolated-process-guide) · [Bicep](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview) · [Design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) · [Modernization](https://learn.microsoft.com/en-us/dotnet/core/porting/)

---

<!-- Editorial guide   /   Before implementation -->
## Editorial guide - How to keep the course accurate

A documentation review establishes the intended behavior. Each future runnable exercise also needs evidence from its target compiler, provider and environment.

### Lesson template

Record prerequisites, one observable goal, a motivating example, exact input, predicted result, annotated trace, guided edit, debugging task, independent variant, misconception check, hint ladder and solution rationale. Include a direct link to the relevant official reference.

### Technical metadata

Give each example an ID, target framework, SDK, language default, package versions, imports, nullable context, operating assumptions and runtime mode. Declare culture, time zone, test clock, database provider and reset requirements when they affect the outcome.

### Verification plan

Build all positive examples and test deliberately invalid examples for expected diagnostic IDs. Run solutions against normal, boundary and failure cases. Check the starter actually fails the intended case. Include clean restores and exported-project parity in the release process.

### Backend verification

Test real HTTP contracts and SQL Server behavior with repeatable fixtures. Check authentication separately from authorization. Test failure during writes, lost responses, redelivery, time-zone transitions and cancellation. Review logs and error bodies for unintended disclosure.

### Version review

At each course release, compare target frameworks with Microsoft support policy and current feature references. Recheck migrations, template defaults, package compatibility and breaking changes. Date-stamp the results. Keep previews and incompatible examples out of the baseline.

### Scope of this edition

This document supplies topics, sequencing, examples, checks, project briefs and workspace requirements. Stage links are primary reading for each topic group. The curriculum and marking scheme are independent proposals. Compiler, IDE, cloud and offline behavior still need implementation testing.

**Primary reading**  
[Language reference](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/) · [Support policy](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core) · [EF releases](https://learn.microsoft.com/en-us/ef/core/what-is-new/) · [Testing strategy](https://learn.microsoft.com/en-us/ef/core/testing/choosing-a-testing-strategy)
