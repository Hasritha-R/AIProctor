import os, json, re, random
GEMINI_KEY=os.getenv("GEMINI_API_KEY","mock"); OPENAI_KEY=os.getenv("OPENAI_API_KEY","mock")
BANK={
  "DATA_STRUCTURES":[
    {"type":"MCQ","text":"Time complexity of binary search?","options":["O(n)","O(log n)","O(n log n)","O(1)"],"correctIndex":1,"marks":2},
    {"type":"MCQ","text":"Which uses LIFO ordering?","options":["Queue","Linked List","Stack","Tree"],"correctIndex":2,"marks":2},
    {"type":"MCQ","text":"Min-heap root contains:","options":["Largest","Smallest","Median","Random"],"correctIndex":1,"marks":2},
    {"type":"MCQ","text":"In-order BST traversal gives:","options":["Random","Reverse sorted","Sorted","Level order"],"correctIndex":2,"marks":2},
    {"type":"MCQ","text":"Space complexity of Merge Sort?","options":["O(1)","O(log n)","O(n)","O(n²)"],"correctIndex":2,"marks":2},
    {"type":"THEORY","text":"Explain the difference between a stack and a queue with real-world examples.","marks":5},
    {"type":"THEORY","text":"Describe QuickSort. Give best, average and worst case time complexity.","marks":8},
    {"type":"THEORY","text":"What is dynamic programming? Explain with the Fibonacci sequence.","marks":6},
    {"type":"THEORY","text":"Explain hashing and two collision resolution methods.","marks":5},
    {"type":"THEORY","text":"Compare arrays and linked lists. When would you use each?","marks":6},
  ],
  "NETWORKS":[
    {"type":"MCQ","text":"Which OSI layer handles IP addressing?","options":["Physical","Data Link","Network","Transport"],"correctIndex":2,"marks":2},
    {"type":"MCQ","text":"TCP ensures:","options":["Speed","Reliability","Low latency","Broadcast"],"correctIndex":1,"marks":2},
    {"type":"MCQ","text":"DNS converts:","options":["IP to MAC","Domain to IP","IP to Domain","MAC to IP"],"correctIndex":1,"marks":2},
    {"type":"MCQ","text":"Which protocol is connectionless?","options":["TCP","FTP","UDP","HTTP"],"correctIndex":2,"marks":2},
    {"type":"MCQ","text":"Class C default subnet mask:","options":["255.0.0.0","255.255.0.0","255.255.255.0","255.255.255.255"],"correctIndex":2,"marks":2},
    {"type":"THEORY","text":"Explain the TCP three-way handshake.","marks":5},
    {"type":"THEORY","text":"What is subnetting? Calculate subnets for 192.168.1.0/26.","marks":8},
    {"type":"THEORY","text":"Compare OSI and TCP/IP models.","marks":6},
    {"type":"THEORY","text":"Explain routing algorithms: Dijkstra vs Bellman-Ford.","marks":5},
    {"type":"THEORY","text":"What is NAT and why is it used?","marks":4},
  ],
  "DBMS":[
    {"type":"MCQ","text":"ACID stands for:","options":["Atomicity Consistency Isolation Durability","Availability Consistency Isolation Durability","Atomicity Concurrency Integrity Durability","None"],"correctIndex":0,"marks":2},
    {"type":"MCQ","text":"3NF eliminates:","options":["Partial dependency","Transitive dependency","Multi-valued dependency","All of above"],"correctIndex":1,"marks":2},
    {"type":"MCQ","text":"Primary key:","options":["Can be NULL","Must be unique","Can repeat","Is optional"],"correctIndex":1,"marks":2},
    {"type":"MCQ","text":"Returns all rows from both tables:","options":["INNER JOIN","LEFT JOIN","RIGHT JOIN","FULL OUTER JOIN"],"correctIndex":3,"marks":2},
    {"type":"MCQ","text":"Deadlock in DBMS occurs when:","options":["Too many users","Transactions wait for each other","Server crash","Wrong query"],"correctIndex":1,"marks":2},
    {"type":"THEORY","text":"Explain normalisation up to 3NF with examples.","marks":8},
    {"type":"THEORY","text":"Compare SQL vs NoSQL databases.","marks":6},
    {"type":"THEORY","text":"What is indexing and how does B-Tree index work?","marks":5},
    {"type":"THEORY","text":"Explain transaction isolation levels.","marks":5},
    {"type":"THEORY","text":"Describe the ER model with a student-course example.","marks":6},
  ],
  "CIRCUITS":[
    {"type":"MCQ","text":"Ohm's Law:","options":["V=IR","V=I/R","I=V/R²","R=VI"],"correctIndex":0,"marks":2},
    {"type":"MCQ","text":"Diode allows current:","options":["Both directions","Only forward biased","Only reverse biased","Never"],"correctIndex":1,"marks":2},
    {"type":"MCQ","text":"Capacitors in parallel:","options":["1/C1+1/C2","C1+C2","C1*C2","C1-C2"],"correctIndex":1,"marks":2},
    {"type":"MCQ","text":"Thevenin's theorem replaces circuit with:","options":["Current source","Voltage + resistor","Current + capacitor","None"],"correctIndex":1,"marks":2},
    {"type":"MCQ","text":"Unit of capacitance:","options":["Henry","Ohm","Farad","Watt"],"correctIndex":2,"marks":2},
    {"type":"THEORY","text":"Explain Kirchhoff's Voltage and Current Laws with examples.","marks":6},
    {"type":"THEORY","text":"Derive transfer function of a first-order RC low-pass filter.","marks":8},
    {"type":"THEORY","text":"What is a transistor? Explain BJT in common-emitter configuration.","marks":6},
    {"type":"THEORY","text":"Explain Thevenin's theorem and apply it to a circuit.","marks":5},
    {"type":"THEORY","text":"Compare ideal and practical op-amps. Explain inverting amplifier.","marks":5},
  ],
}
SECTION_MAP={"CSE-A":"DATA_STRUCTURES","CSE-B":"DATA_STRUCTURES","IT-A":"NETWORKS","IT-B":"NETWORKS","ECE-A":"CIRCUITS","ECE-B":"CIRCUITS","MCA":"DBMS","default":"DATA_STRUCTURES"}

def generate_questions(subject:str,count:int=10,section:str="default"):
    resolved=SECTION_MAP.get(section,subject)
    if GEMINI_KEY and GEMINI_KEY!="mock":
        try:
            import google.generativeai as genai; genai.configure(api_key=GEMINI_KEY)
            model=genai.GenerativeModel("gemini-1.5-flash")
            prompt=f"Generate {count} exam questions for {resolved.replace('_',' ')}. Include {count//2} MCQ and {count-count//2} THEORY. Return ONLY a JSON array: [{{\"type\":\"MCQ\",\"text\":\"...\",\"options\":[\"A\",\"B\",\"C\",\"D\"],\"correctIndex\":0,\"marks\":2}},{{\"type\":\"THEORY\",\"text\":\"...\",\"marks\":5}}]"
            resp=model.generate_content(prompt)
            m=re.search(r'\[.*\]',resp.text,re.DOTALL)
            if m: return json.loads(m.group())
        except: pass
    bank=BANK.get(resolved,BANK["DATA_STRUCTURES"]); shuffled=bank.copy(); random.shuffle(shuffled); return shuffled[:count]
