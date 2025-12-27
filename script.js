async function fetchUserData() {
    const userId = document.getElementById("userId").value.trim();
    const message = document.getElementById("message");
    const resultTable = document.getElementById("resultTable");
    const resultBody = document.getElementById("resultBody");
  
    message.textContent = "";
    resultTable.style.display = "none";
    resultBody.innerHTML = "";
  
    if (!userId) {
      message.textContent = "Please enter a user ID.";
      return;
    }
  
    try {
      
      const userRatingResponse = await fetch(`https://codeforces.com/api/user.rating?handle=${userId}`);
      const userRatingData = await userRatingResponse.json();
  
      if (userRatingData.status !== "OK") {
        message.textContent = "Enter a valid user ID.";
        return;
      }
  
      const contests = userRatingData.result;
  
      
      for (const contest of contests) {
        const contestId = contest.contestId;
        const contestName = contest.contestName;
        const date = new Date(contest.ratingUpdateTimeSeconds * 1000).toLocaleDateString();
        const ratingBefore = contest.oldRating;
        const ratingChange = contest.newRating - contest.oldRating;
        const ratingAfter = contest.newRating;
  

        
        const standingsResponse = await fetch(`https://codeforces.com/api/contest.standings?contestId=${contestId}&asManager=false&from=6000`);
        const standingsData = await standingsResponse.json();
  
        let totalParticipants = "N/A";
        let percentile = "N/A";
  
        if (standingsData.status === "OK") {
          totalParticipants = standingsData.result.totalRows;
          const rows = standingsData.result.rows;
            // Access the last row and get the rank
            const lastParty = rows[rows.length - 1];
            const lastRank = lastParty.rank;
          console.log(lastRank)
          console.log(lastRank,contest.rank)
          percentile= ((lastRank-contest.rank)/lastRank)*100 
          
        }
  
    
        const row = `<tr>
          <td>${contestName}</td>
          <td>${date}</td>
          
          <td>${ratingBefore}</td>
          <td>${ratingChange}</td>
          <td>${ratingAfter}</td>
          
          <td>${percentile}</td>
        </tr>`;
        resultBody.innerHTML += row;
        resultTable.style.display = "table";
      }
  
      
    } catch (error) {
      console.error("Error fetching data:", error);
      message.textContent = "An error occurred. Please try again later.";
    }
  }
  