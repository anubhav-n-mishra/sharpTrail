import syllabus from '../CSharp-DotNet-Syllabus.md'
import labs from './labs.json'
export const pad=n=>String(n).padStart(2,'0')
const pages=syllabus.replaceAll('\r','').split('\n---\n').map(section=>{
 const [body,reading='']=section.split('**Primary reading**')
 const [intro,...rows]=body.split('\n### ')
 return {title:intro.match(/## .+? - (.+)/)?.[1],rows:rows.map(r=>r.trim().split(/\n\n/)),refs:[...reading.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(([,label,url])=>({label,url}))}
})
export const groups=['Foundations','Core C#','Advanced','Backend','Production','Delivery']
export const stages=pages.slice(2,20).map(({title,rows,refs},idx)=>({
 title,refs,idx,check:rows[5][1],items:rows.slice(0,5).map(([name,scope],j)=>{
 const id=idx*5+j
 return {id,idx,title:name.slice(6),scope,...labs[id]}
 })
}))
export const lessons=stages.flatMap(s=>s.items)
export const projects=[...[...pages[20].rows,...pages[21].rows].filter((_,i)=>i%2===0).map(([name,brief],i)=>({
 title:name.split('/  ')[1],brief,steps:[pages[20+Math.floor(i/3)].rows[(i%3)*2+1]],stage:[3,7,10,12,14,16][i]
})),{title:pages[22].title,stage:18,brief:'Build a multi-tenant service for reserving meeting rooms across offices. Your system must prevent overlapping reservations.',steps:pages[22].rows}]
export const rubric=pages[27].rows
export const challenges=[
['A personal greeting','Read a name. Print Hello, followed by a space, the name and an exclamation mark.','Use an interpolated string.','"Hello, "+s+"!"',[['Ada','Hello, Ada!'],['Bo','Hello, Bo!'],['Jo Li','Hello, Jo Li!']]],
['Whole minutes','Given a nonnegative number of seconds, print the number of complete minutes.','Both operands should be integers.','int.Parse(s)/60',[['119','1'],['0','0'],['3600','60']]],
['Even or odd','Print Even for an even integer and Odd otherwise.','A remainder of zero means evenly divisible.','int.Parse(s)%2==0?"Even":"Odd"',[['2','Even'],['-3','Odd'],['0','Even']]],
['Ticket desk','Under 12 prints Child, 12 through 59 prints Adult, and 60 or more prints Senior.','Use switch with relational patterns.','int.Parse(s) switch { <12=>"Child", <60=>"Adult", _=>"Senior" }',[['11','Child'],['12','Adult'],['59','Adult'],['60','Senior']]],
['Basket discount','Take 10% off a subtotal of 100 or more. Print exactly two decimal places.','Use decimal and ToString("F2").','(decimal.Parse(s)*(decimal.Parse(s)>=100?0.9m:1m)).ToString("F2")',[['99','99.00'],['100','90.00'],['125','112.50']]],
['Sum to N','Print the sum from 1 to N inclusive for 0 to 1000.','Accumulate in a loop or sum a range.','Enumerable.Range(1,int.Parse(s)).Sum()',[['3','6'],['0','0'],['10','55']]],
['Reverse a word','Reverse the order of characters in a simple ASCII word.','Use a loop from the last index or Reverse.','new string(s.Reverse().ToArray())',[['trail','liart'],['x','x'],['code','edoc']]],
['Find the largest','Read space-separated integers and print the greatest one.','Split, parse, then call Max.','s.Split(\' \').Select(int.Parse).Max()',[['1 5 2','5'],['-5 -3','-3'],['7','7']]],
['Count vowels','Count English vowels in an ASCII word. Ignore case.','Normalize casing before testing membership.','s.ToLowerInvariant().Count(c=>"aeiou".Contains(c))',[['Apple','2'],['sky','0'],['Audio','4']]],
['Unique tags','Print the number of distinct space-separated tags, ignoring case.','Use an ordinal case-insensitive comparer.','s.Split(\' \').Distinct(StringComparer.OrdinalIgnoreCase).Count()',[['A B a','2'],['net net','1'],['a b c','3']]],
['First repeat','Print the first repeated character, or - if no character repeats.','HashSet.Add tells you whether the character was new.','s.Where((c,i)=>s[..i].Contains(c)).DefaultIfEmpty(\'-\').First()',[['abba','b'],['abc','-'],['aa','a']]],
['Passing average','Average space-separated integer scores of 50 or above. Print one decimal place or None.','Filter before calling Average.','s.Split(\' \').Select(int.Parse).Where(n=>n>=50).ToArray() is {Length:>0} a ? a.Average().ToString("F1") : "None"',[['50 49 51','50.5'],['4 10','None'],['100','100.0']]],
['Page count','Print how many pages of 10 are needed for a nonnegative number of rows.','Round fractional pages up.','Math.Ceiling(int.Parse(s)/10m)',[['10','1'],['0','0'],['21','3']]],
['Safe parser','Print a valid 32-bit signed integer without leading zeros. Print Invalid on failure.','TryParse handles out-of-range values too.','int.TryParse(s,out int n)?n.ToString():"Invalid"',[['004','4'],['3x','Invalid'],['2147483648','Invalid']]],
['Route parser','Print just the absolute path from an absolute HTTPS URL.','Inspect Uri.AbsolutePath.','new Uri(s).AbsolutePath',[['https://example.org/a?b=2','/a'],['https://example.org/','/'],['https://example.org/z/4','/z/4']]],
['Stock check','Read stock and requested quantity separated by a space. Print 400 for a nonpositive request, 409 for insufficient stock or 201 on success.','Check invalid input before checking availability.','s.Split(\' \').Select(int.Parse).ToArray() is [var stock,var n] ? (n<=0?400:n>stock?409:201) : 400',[['3 3','201'],['0 1','409'],['9 0','400']]],
['Duplicate deliveries','Read message IDs separated by spaces. Print how many deliveries are duplicates, counting each repeated delivery.','Subtract unique IDs from total deliveries.','s.Split(\' \').Length-s.Split(\' \').Distinct().Count()',[['a a a b','2'],['x','0'],['a b b a','2']]],
['Latency p95','For positive integer timings separated by spaces, print nearest-rank p95.','Sort, then use the ceiling of 0.95 times the count as a one-based rank.','s.Split(\' \').Select(int.Parse).Order().ElementAt((int)Math.Ceiling(.95*s.Split(\' \').Length)-1)',[['10 75 2','75'],['1','1'],['1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20','19']]]
].map(([title,brief,hint,solution,cases],id)=>{
 const starter='string s = Console.ReadLine() ?? "";\n'
 return {title,brief,hint,cases,id,level:id<6?'Easy':id<12?'Intermediate':'Applied',starter:starter+'// Write your solution here\n',solution:starter+'Console.WriteLine('+solution+');'}
})
