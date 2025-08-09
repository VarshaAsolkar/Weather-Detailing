trigger AccountTrigger on Account (after insert) {
    List<Account> accountsToUpdate = new List<Account>();

    for (Account acc : Trigger.new) {
        if (acc.Rating == null) { // Set only if Rating is not already set
            Account updatedAcc = new Account(
                Id = acc.Id,
                Rating = 'Cold'
            );
            accountsToUpdate.add(updatedAcc);
        }
    }

    if (!accountsToUpdate.isEmpty()) {
        update accountsToUpdate;
    }
}